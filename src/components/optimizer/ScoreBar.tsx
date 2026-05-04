"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { scoreToTailwind } from "@/lib/utils/format";

interface ScoreBarProps {
  label: string;
  score: number;
  showValue?: boolean;
  animated?: boolean;
  size?: "sm" | "md";
}

export function ScoreBar({
  label,
  score,
  showValue = true,
  animated = true,
  size = "md",
}: ScoreBarProps) {
  const colorClass = scoreToTailwind(score);

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between">
        <span
          className={cn(
            "font-medium text-foreground",
            size === "sm" ? "text-xs" : "text-sm"
          )}
        >
          {label}
        </span>
        {showValue && (
          <span
            className={cn(
              "font-semibold tabular-nums",
              size === "sm" ? "text-xs" : "text-sm",
              score < 50
                ? "text-red-500"
                : score < 75
                ? "text-amber-500"
                : "text-emerald-500"
            )}
          >
            {score}
          </span>
        )}
      </div>
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-full bg-muted",
          size === "sm" ? "h-1.5" : "h-2"
        )}
      >
        {animated ? (
          <motion.div
            className={cn("h-full rounded-full", colorClass)}
            initial={{ width: 0 }}
            animate={{ width: `${score}%` }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        ) : (
          <div
            className={cn("h-full rounded-full", colorClass)}
            style={{ width: `${score}%` }}
          />
        )}
      </div>
    </div>
  );
}
