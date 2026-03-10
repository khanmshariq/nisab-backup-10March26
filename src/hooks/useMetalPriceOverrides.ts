import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY_GOLD = "nisab-gold-price-override";
const STORAGE_KEY_SILVER = "nisab-silver-price-override";

export interface MetalPriceOverrides {
  gold: number | null;
  silver: number | null;
}

export function useMetalPriceOverrides() {
  const [overrides, setOverrides] = useState<MetalPriceOverrides>(() => {
    if (typeof window !== "undefined") {
      const goldOverride = localStorage.getItem(STORAGE_KEY_GOLD);
      const silverOverride = localStorage.getItem(STORAGE_KEY_SILVER);
      return {
        gold: goldOverride ? parseFloat(goldOverride) : null,
        silver: silverOverride ? parseFloat(silverOverride) : null,
      };
    }
    return { gold: null, silver: null };
  });

  const setGoldOverride = useCallback((price: number | null) => {
    setOverrides((prev) => ({ ...prev, gold: price }));
    if (price !== null) {
      localStorage.setItem(STORAGE_KEY_GOLD, price.toString());
    } else {
      localStorage.removeItem(STORAGE_KEY_GOLD);
    }
  }, []);

  const setSilverOverride = useCallback((price: number | null) => {
    setOverrides((prev) => ({ ...prev, silver: price }));
    if (price !== null) {
      localStorage.setItem(STORAGE_KEY_SILVER, price.toString());
    } else {
      localStorage.removeItem(STORAGE_KEY_SILVER);
    }
  }, []);

  const resetToMarketPrices = useCallback(() => {
    setOverrides({ gold: null, silver: null });
    localStorage.removeItem(STORAGE_KEY_GOLD);
    localStorage.removeItem(STORAGE_KEY_SILVER);
  }, []);

  const hasOverrides = overrides.gold !== null || overrides.silver !== null;

  return {
    overrides,
    setGoldOverride,
    setSilverOverride,
    resetToMarketPrices,
    hasOverrides,
  };
}
