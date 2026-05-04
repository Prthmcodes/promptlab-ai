"use client";

import { useState, useEffect, useCallback } from "react";
import type { HistoryEntry } from "@/lib/storage/types";
import type { OptimizationResult } from "@/lib/ai/types";
import {
  loadHistory,
  addHistoryEntry,
  removeHistoryEntry,
  clearHistory,
  getHistoryEntry,
} from "@/lib/storage/history";

interface UseHistoryReturn {
  entries: HistoryEntry[];
  addEntry: (result: OptimizationResult) => void;
  removeEntry: (id: string) => void;
  clearAll: () => void;
  getEntry: (id: string) => HistoryEntry | undefined;
}

export function useHistory(): UseHistoryReturn {
  const [entries, setEntries] = useState<HistoryEntry[]>([]);

  // SSR-safe load on mount
  useEffect(() => {
    setEntries(loadHistory().entries);
  }, []);

  const addEntry = useCallback((result: OptimizationResult) => {
    addHistoryEntry(result);
    setEntries(loadHistory().entries);
  }, []);

  const removeEntry = useCallback((id: string) => {
    removeHistoryEntry(id);
    setEntries(loadHistory().entries);
  }, []);

  const clearAll = useCallback(() => {
    clearHistory();
    setEntries([]);
  }, []);

  const getEntry = useCallback((id: string) => getHistoryEntry(id), []);

  return { entries, addEntry, removeEntry, clearAll, getEntry };
}
