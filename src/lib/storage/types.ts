import type { OptimizationResult } from "@/lib/ai/types";

export interface HistoryEntry {
  id: string;
  result: OptimizationResult;
  savedAt: number;
  label?: string;
}

export interface HistoryStore {
  version: number;
  entries: HistoryEntry[];
}
