"use client";

import { Trash2Icon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useHistory } from "@/hooks/useHistory";
import { HistoryList } from "./HistoryList";
import { HistoryEmptyState } from "./HistoryEmptyState";
import type { OptimizationResult } from "@/lib/ai/types";

export function HistoryPageClient() {
  const { entries, removeEntry, clearAll } = useHistory();

  const handleRestore = (_result: OptimizationResult) => {
    // Navigation handled inside HistoryCard
  };

  if (entries.length === 0) return <HistoryEmptyState />;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {entries.length} saved session{entries.length !== 1 ? "s" : ""}
        </p>
        <Button
          variant="ghost"
          size="sm"
          onClick={clearAll}
          className="gap-1.5 text-xs text-muted-foreground hover:text-destructive"
        >
          <Trash2Icon className="h-3 w-3" />
          Clear all
        </Button>
      </div>
      <HistoryList
        entries={entries}
        onDelete={removeEntry}
        onRestore={handleRestore}
      />
    </div>
  );
}
