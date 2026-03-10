import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "nisab-hawl-tracker";
const LUNAR_YEAR_DAYS = 354; // Islamic lunar year

export interface HawlData {
  startDate: string; // ISO date string
  notes?: string;
}

export interface HawlStatus {
  startDate: Date;
  endDate: Date;
  daysElapsed: number;
  daysRemaining: number;
  percentComplete: number;
  isComplete: boolean;
  notes?: string;
}

export function useHawlTracker() {
  const [hawlData, setHawlDataState] = useState<HawlData | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        try {
          const parsed = JSON.parse(stored) as HawlData;
          setHawlDataState(parsed);
        } catch {
          console.error("Failed to parse Hawl data");
        }
      }
    }
  }, []);

  const setHawlData = useCallback((data: HawlData | null) => {
    if (data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
    setHawlDataState(data);
  }, []);

  const getHawlStatus = useCallback((): HawlStatus | null => {
    if (!hawlData) return null;

    const startDate = new Date(hawlData.startDate);
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + LUNAR_YEAR_DAYS);

    const now = new Date();
    const totalMs = LUNAR_YEAR_DAYS * 24 * 60 * 60 * 1000;
    const elapsedMs = now.getTime() - startDate.getTime();
    const daysElapsed = Math.floor(elapsedMs / (24 * 60 * 60 * 1000));
    const daysRemaining = Math.max(0, LUNAR_YEAR_DAYS - daysElapsed);
    const percentComplete = Math.min(100, Math.max(0, (elapsedMs / totalMs) * 100));
    const isComplete = daysRemaining === 0;

    return {
      startDate,
      endDate,
      daysElapsed: Math.max(0, daysElapsed),
      daysRemaining,
      percentComplete,
      isComplete,
      notes: hawlData.notes,
    };
  }, [hawlData]);

  const startNewHawl = useCallback((notes?: string) => {
    const today = new Date().toISOString().split("T")[0];
    setHawlData({ startDate: today, notes });
  }, [setHawlData]);

  const resetHawl = useCallback(() => {
    setHawlData(null);
  }, [setHawlData]);

  const updateNotes = useCallback((notes: string) => {
    if (hawlData) {
      setHawlData({ ...hawlData, notes });
    }
  }, [hawlData, setHawlData]);

  return {
    hawlData,
    setHawlData,
    getHawlStatus,
    startNewHawl,
    resetHawl,
    updateNotes,
    hasActiveHawl: !!hawlData,
  };
}
