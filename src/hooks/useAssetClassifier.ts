import { useState, useEffect, useRef, useCallback } from "react";

interface ClassificationResult {
  category: string;
  confidence: number;
}

export function useAssetClassifier() {
  const [isReady, setIsReady] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const workerRef = useRef<Worker | null>(null);
  const pendingRequests = useRef<Map<string, (result: ClassificationResult) => void>>(new Map());

  useEffect(() => {
    // Create worker
    workerRef.current = new Worker(
      new URL("../lib/ai/worker.ts", import.meta.url),
      { type: "module" }
    );

    // Handle messages from worker
    workerRef.current.onmessage = (event) => {
      const { type, id, result, error, progress: prog } = event.data;

      switch (type) {
        case "ready":
          setIsReady(true);
          setIsLoading(false);
          break;
        case "progress":
          if (typeof prog === "number") {
            setProgress(prog);
          }
          break;
        case "result":
          if (id && pendingRequests.current.has(id)) {
            pendingRequests.current.get(id)?.(result);
            pendingRequests.current.delete(id);
          }
          break;
        case "error":
          console.error("Worker error:", error);
          if (id && pendingRequests.current.has(id)) {
            pendingRequests.current.get(id)?.({ category: "unknown", confidence: 0 });
            pendingRequests.current.delete(id);
          }
          break;
      }
    };

    // Initialize the classifier
    setIsLoading(true);
    workerRef.current.postMessage({ type: "init", id: "init" });

    return () => {
      workerRef.current?.terminate();
    };
  }, []);

  const classify = useCallback((text: string): Promise<ClassificationResult> => {
    return new Promise((resolve) => {
      if (!workerRef.current) {
        resolve({ category: "unknown", confidence: 0 });
        return;
      }

      const id = Math.random().toString(36).substring(7);
      pendingRequests.current.set(id, resolve);
      workerRef.current.postMessage({ type: "classify", text, id });

      // Timeout after 10 seconds
      setTimeout(() => {
        if (pendingRequests.current.has(id)) {
          pendingRequests.current.delete(id);
          resolve({ category: "unknown", confidence: 0 });
        }
      }, 10000);
    });
  }, []);

  return {
    isReady,
    isLoading,
    progress,
    classify,
  };
}
