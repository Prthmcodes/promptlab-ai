"use client";

import { useState, useMemo } from "react";
import { SearchIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { TASK_TYPES } from "@/lib/utils/constants";
import type { HistoryEntry } from "@/lib/storage/types";
import type { OptimizationResult, TaskType } from "@/lib/ai/types";
import { HistoryCard } from "./HistoryCard";

interface HistoryListProps {
  entries: HistoryEntry[];
  onDelete: (id: string) => void;
  onRestore: (result: OptimizationResult) => void;
}

export function HistoryList({ entries, onDelete, onRestore }: HistoryListProps) {
  const [search, setSearch] = useState("");
  const [taskFilter, setTaskFilter] = useState<TaskType | "all">("all");

  const filtered = useMemo(() => {
    return entries
      .filter((e) =>
        taskFilter === "all" ? true : e.result.taskType === taskFilter
      )
      .filter((e) =>
        search.trim()
          ? e.result.originalPrompt
              .toLowerCase()
              .includes(search.trim().toLowerCase())
          : true
      );
  }, [entries, search, taskFilter]);

  return (
    <div className="flex flex-col gap-4">
      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            placeholder="Search prompts…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setTaskFilter("all")}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              taskFilter === "all"
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-background text-muted-foreground border-border hover:text-foreground"
            }`}
          >
            All
          </button>
          {(Object.keys(TASK_TYPES) as TaskType[]).map((t) => (
            <button
              key={t}
              onClick={() => setTaskFilter(t)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                taskFilter === t
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-muted-foreground border-border hover:text-foreground"
              }`}
            >
              {TASK_TYPES[t].emoji} {TASK_TYPES[t].label}
            </button>
          ))}
        </div>
      </div>

      {/* Count */}
      <p className="text-xs text-muted-foreground">
        Showing {filtered.length} of {entries.length} session
        {entries.length !== 1 ? "s" : ""}
      </p>

      {/* List */}
      {filtered.length === 0 ? (
        <p className="text-sm text-muted-foreground py-8 text-center">
          No results match your filters.
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          {filtered.map((entry) => (
            <HistoryCard
              key={entry.id}
              entry={entry}
              onDelete={onDelete}
              onRestore={onRestore}
            />
          ))}
        </div>
      )}
    </div>
  );
}
