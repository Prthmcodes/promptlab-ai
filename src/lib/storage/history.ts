import type { HistoryEntry, HistoryStore } from "./types";
import type { OptimizationResult } from "@/lib/ai/types";
import {
  HISTORY_STORAGE_KEY,
  HISTORY_SCHEMA_VERSION,
  MAX_HISTORY_ENTRIES,
} from "@/lib/utils/constants";

function emptyStore(): HistoryStore {
  return { version: HISTORY_SCHEMA_VERSION, entries: [] };
}

export function loadHistory(): HistoryStore {
  if (typeof window === "undefined") return emptyStore();
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return emptyStore();
    const parsed = JSON.parse(raw) as HistoryStore;
    if (parsed.version !== HISTORY_SCHEMA_VERSION) return emptyStore();
    return parsed;
  } catch {
    return emptyStore();
  }
}

export function saveHistory(store: HistoryStore): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(store));
}

export function addHistoryEntry(result: OptimizationResult): HistoryEntry {
  const store = loadHistory();
  const entry: HistoryEntry = { id: result.id, result, savedAt: Date.now() };
  const entries = [entry, ...store.entries].slice(0, MAX_HISTORY_ENTRIES);
  saveHistory({ ...store, entries });
  return entry;
}

export function removeHistoryEntry(id: string): void {
  const store = loadHistory();
  saveHistory({
    ...store,
    entries: store.entries.filter((e) => e.id !== id),
  });
}

export function clearHistory(): void {
  saveHistory(emptyStore());
}

export function getHistoryEntry(id: string): HistoryEntry | undefined {
  return loadHistory().entries.find((e) => e.id === id);
}
