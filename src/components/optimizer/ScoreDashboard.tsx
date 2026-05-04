"use client";

import { cn } from "@/lib/utils";
import { scoreToColor } from "@/lib/utils/format";
import { SCORE_LABELS } from "@/lib/utils/constants";
import type { PromptScores } from "@/lib/ai/types";
import { ScoreBar } from "./ScoreBar";

interface ScoreDashboardProps {
  scores: PromptScores;
  label?: string;
  compact?: boolean;
}

export function ScoreDashboard({ scores, compact = false }: ScoreDashboardProps) {
  const overallColor = scoreToColor(scores.overall);
  const ringColorClass =
    overallColor === "green"
      ? "text-emerald-500"
      : overallColor === "yellow"
      ? "text-amber-500"
      : "text-red-500";

  const dimensions = (
    [
      "clarity",
      "context",
      "specificity",
      "outputControl",
    ] as const
  ).map((key) => ({ key, label: SCORE_LABELS[key], score: scores[key] }));

  return (
    <div className={cn("flex flex-col gap-3", compact ? "gap-2" : "gap-3")}>
      {/* Overall ring */}
      <div className="flex items-center gap-3">
        <div className={cn("relative flex shrink-0 items-center justify-center", compact ? "h-12 w-12" : "h-14 w-14")}>
          <svg className="absolute inset-0 -rotate-90" viewBox="0 0 56 56">
            <circle
              cx="28"
              cy="28"
              r="24"
              fill="none"
              strokeWidth="4"
              className="stroke-muted"
            />
            <circle
              cx="28"
              cy="28"
              r="24"
              fill="none"
              strokeWidth="4"
              strokeDasharray={`${(scores.overall / 100) * 150.8} 150.8`}
              strokeLinecap="round"
              className={cn(
                overallColor === "green"
                  ? "stroke-emerald-500"
                  : overallColor === "yellow"
                  ? "stroke-amber-500"
                  : "stroke-red-500"
              )}
            />
          </svg>
          <span className={cn("font-bold tabular-nums", ringColorClass, compact ? "text-xs" : "text-sm")}>
            {scores.overall}
          </span>
        </div>
        <div>
          <p className="text-sm font-medium text-foreground">
            {SCORE_LABELS.overall}
          </p>
          <p className="text-xs text-muted-foreground">
            {scores.overall >= 75
              ? "Strong prompt"
              : scores.overall >= 50
              ? "Decent prompt"
              : "Needs work"}
          </p>
        </div>
      </div>

      {/* Dimension bars */}
      <div className={cn("grid gap-2", compact ? "grid-cols-2" : "grid-cols-2 gap-3")}>
        {dimensions.map(({ key, label, score }) => (
          <ScoreBar
            key={key}
            label={label}
            score={score}
            size={compact ? "sm" : "md"}
          />
        ))}
      </div>
    </div>
  );
}
