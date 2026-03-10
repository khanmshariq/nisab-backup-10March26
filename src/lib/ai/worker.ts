/// <reference lib="webworker" />

import { pipeline, type PipelineType } from "@xenova/transformers";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let classifier: any = null;

// Asset categories for Zakat classification
const ASSET_CATEGORIES = {
  gold: ["gold", "jewelry", "ornament", "necklace", "ring", "bracelet", "earring", "chain", "bullion"],
  silver: ["silver", "silverware"],
  cash: ["cash", "money", "bank", "savings", "account", "deposit", "salary", "income", "dollar", "rupee", "dirham", "riyal"],
  investments: ["stock", "share", "mutual fund", "etf", "bond", "investment", "portfolio", "401k", "ira", "retirement", "crypto", "bitcoin", "ethereum"],
  business: ["inventory", "merchandise", "goods", "product", "business", "trade", "stock-in-trade", "receivables"],
};

// Simple keyword-based classification as fallback
function keywordClassify(text: string): { category: string; confidence: number } {
  const lowerText = text.toLowerCase();
  
  for (const [category, keywords] of Object.entries(ASSET_CATEGORIES)) {
    for (const keyword of keywords) {
      if (lowerText.includes(keyword)) {
        return { category, confidence: 0.85 };
      }
    }
  }
  
  return { category: "unknown", confidence: 0.3 };
}

// Initialize the classifier model
async function initClassifier() {
  if (classifier) return classifier;
  
  try {
    // Use a small, fast zero-shot classification model
    classifier = await pipeline(
      "zero-shot-classification" as PipelineType,
      "Xenova/mobilebert-uncased-mnli",
      { progress_callback: (progress: { status: string; progress?: number }) => {
        self.postMessage({ type: "progress", ...progress });
      }}
    );
    return classifier;
  } catch (error) {
    console.error("Failed to load classifier model:", error);
    return null;
  }
}

// Classify user input text
async function classifyAsset(text: string): Promise<{ category: string; confidence: number }> {
  // First try keyword matching for common cases (faster)
  const keywordResult = keywordClassify(text);
  if (keywordResult.confidence > 0.8) {
    return keywordResult;
  }

  // Fall back to ML model for ambiguous cases
  try {
    const model = await initClassifier();
    if (!model) {
      return keywordResult;
    }

    const labels = ["gold jewelry or ornaments", "silver items", "cash or bank savings", "investments and stocks", "business inventory"];
    const result = await model(text, labels);
    
    const categoryMap: Record<string, string> = {
      "gold jewelry or ornaments": "gold",
      "silver items": "silver",
      "cash or bank savings": "cash",
      "investments and stocks": "investments",
      "business inventory": "business",
    };

    return {
      category: categoryMap[result.labels[0]] || "unknown",
      confidence: result.scores[0],
    };
  } catch (error) {
    console.error("Classification error:", error);
    return keywordResult;
  }
}

// Handle messages from main thread
self.onmessage = async (event: MessageEvent) => {
  const { type, text, id } = event.data;

  switch (type) {
    case "init":
      try {
        await initClassifier();
        self.postMessage({ type: "ready", id });
      } catch (error) {
        self.postMessage({ type: "error", error: String(error), id });
      }
      break;

    case "classify":
      try {
        const result = await classifyAsset(text);
        self.postMessage({ type: "result", result, id });
      } catch (error) {
        self.postMessage({ type: "error", error: String(error), id });
      }
      break;

    default:
      self.postMessage({ type: "error", error: "Unknown message type", id });
  }
};

export {};
