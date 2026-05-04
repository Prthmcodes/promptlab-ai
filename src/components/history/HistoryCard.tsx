"use client";

import { useRouter } from "next/navigation";
import { TrashIcon, RotateCcwIcon, TrophyIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TASK_TYPES, VARIANT_STYLES } from "@/lib/utils/constants";
import { formatRelativeTime, truncatePrompt, scoreToColor } from "@/lib/utils/format";
import type { HistoryEntry } from "@/lib/storage/types";
import type { OptimizationResult } from "@/lib/ai/types";
import { cn } from "@/lib/utils";

interface HistoryCardProps {
  entry: HistoryEntry;
  onDelete: (id: string) => void;
  onRestore: (result: OptimizationResult) => void;
}

export function HistoryCard({ entry, onDelete, onRestore }: HistoryCardProps) {
  const router = useRouter();
  const { result } = entry;
  const taskConfig = TASK_TYPES[result.taskType];
  const winner = result.variants.find((v) => v.style === result.bestExplanation.winner);
  const overallScore = winner?.scores.overall ?? 0;
  const scoreColor = scoreToColor(overallScore);
  const winnerStyle = winner ? VARIANT_STYLES[winner.style] : null;

  const handleRestore = () => {
    sessionStorage.setItem("promptlab_restore", JSON.stringify(result));
    onRestore(result);
    router.push("/optimizer");
  };

  const strokeColor =
    scoreColor === "green"
      ? "stroke-emerald-500"
      : scoreColor === "yellow"
      ? "stroke-amber-500"
      : "stroke-red-500";

  const textColor =
    scoreColor === "green"
      ? "text-emerald-500"
      : scoreColor === "yellow"
      ? "text-amber-500"
      : "text-red-500";

  return (
    <div className="flex items-center gap-4 rounded-xl border border-border/60 bg-card px-4 py-3.5 transition-colors hover:border-border hover:bg-accent/30">
      {/* Score ring */}
      <div className="relative flex h-11 w-11 shrink-0 items-center justify-center">
        <svg className="absolute inset-0 -rotate-90" viewBox="0 0 44 44">
          <circle cx="22" cy="22" r="18" fill="none" strokeWidth="3" className="stroke-muted" />
          <circle
            cx="22"
            cy="22"
            r="18"
            fill="none"
            strokeWidth="3"
            strokeDasharray={`${(overallScore / 100) * 113.1} 113.1`}
            strokeLinecap="round"
            className={strokeColor}
          />
        </svg>
        <span className={cn("text-[11px] font-bold tabular-nums", textColor)}>
          {overallScore}
        </span>
      </div>

      {/* Middle — prompt + badges */}
      <div className="flex flex-col gap-1 min-w-0 flex-1">
        <p className="text-sm font-medium text-foreground leading-snug">
          {truncatePrompt(result.originalPrompt, 90)}
        </p>
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant="secondary" className="gap-1 text-[11px] py-0 h-5">
            <span>{taskConfig.emoji}</span>
            {taskConfig.label}
          </Badge>
          {winnerStyle && (
            <Badge className={cn("gap-1 text-[11px] py-0 h-5 border-0", winnerStyle.badgeColor)}>
              <TrophyIcon className="h-2.5 w-2.5" />
              {winnerStyle.label}
            </Badge>
          )}
          <span className="text-[11px] text-muted-foreground">
            {formatRelativeTime(entry.savedAt)}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 shrink-0">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleRestore}
          className="gap-1.5 text-xs h-8"
        >
          <RotateCcwIcon className="h-3 w-3" />
          Restore
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => onDelete(entry.id)}
          className="h-8 w-8 text-muted-foreground hover:text-destructive"
        >
          <TrashIcon className="h-3.5 w-3.5" />
          <span className="sr-only">Delete</span>
        </Button>
      </div>
    </div>
  );
}
