import { useState, useEffect, useCallback } from "react";

export interface SavedZakatCalculation {
  id: string;
  type: "zakat";
  timestamp: number;
  currencyCode: string;
  data: {
    nisabStandard: "gold" | "silver";
    assets: {
      cash: number;
      bankBalance: number;
      gold24k999: number;
      gold24k995: number;
      gold22k: number;
      gold18k: number;
      silver999: number;
      silverJewellery: number;
      stocks: number;
      mutualFunds: number;
      crypto: number;
      businessGoods: number;
    };
    liabilities: number;
  };
  result: {
    totalAssets: number;
    netAssets: number;
    nisabThreshold: number;
    zakatDue: number;
    isEligible: boolean;
  };
}

export interface SavedSalaryCalculation {
  id: string;
  type: "salary";
  timestamp: number;
  currencyCode: string;
  data: {
    basicSalary: number;
    housingAllowance: number;
    transportAllowance: number;
    otherAllowances: number;
    deductions: number;
  };
  result: {
    grossSalary: number;
    netSalary: number;
  };
}

export interface SavedFinancingCalculation {
  id: string;
  type: "financing";
  timestamp: number;
  currencyCode: string;
  data: {
    financingType: "murabaha" | "ijarah" | "musharakah";
    principal: number;
    duration: number;
    rate: number;
  };
  result: {
    monthlyPayment: number;
    totalPayment: number;
    totalProfit: number;
  };
}

export type SavedCalculation = SavedZakatCalculation | SavedSalaryCalculation | SavedFinancingCalculation;

const STORAGE_KEY = "nisab-saved-calculations";
const MAX_SAVED = 50;

function generateId(): string {
  return `calc_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

export function useSavedCalculations() {
  const [calculations, setCalculations] = useState<SavedCalculation[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        try {
          const parsed = JSON.parse(stored) as SavedCalculation[];
          setCalculations(parsed);
        } catch {
          console.error("Failed to parse saved calculations");
        }
      }
    }
  }, []);

  // Persist to localStorage
  const persist = useCallback((newCalcs: SavedCalculation[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newCalcs));
    setCalculations(newCalcs);
  }, []);

  const saveCalculation = useCallback((
    calc: Omit<SavedCalculation, "id" | "timestamp">
  ) => {
    const newCalc: SavedCalculation = {
      ...calc,
      id: generateId(),
      timestamp: Date.now(),
    } as SavedCalculation;

    setCalculations((prev) => {
      const updated = [newCalc, ...prev].slice(0, MAX_SAVED);
      persist(updated);
      return updated;
    });

    return newCalc.id;
  }, [persist]);

  const deleteCalculation = useCallback((id: string) => {
    setCalculations((prev) => {
      const updated = prev.filter((c) => c.id !== id);
      persist(updated);
      return updated;
    });
  }, [persist]);

  const clearAllCalculations = useCallback(() => {
    persist([]);
  }, [persist]);

  const getCalculationsByType = useCallback(<T extends SavedCalculation["type"]>(
    type: T
  ): Extract<SavedCalculation, { type: T }>[] => {
    return calculations.filter((c) => c.type === type) as Extract<SavedCalculation, { type: T }>[];
  }, [calculations]);

  return {
    calculations,
    saveCalculation,
    deleteCalculation,
    clearAllCalculations,
    getCalculationsByType,
  };
}
