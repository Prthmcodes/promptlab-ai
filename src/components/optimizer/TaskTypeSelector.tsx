"use client";

import { cn } from "@/lib/utils";
import { TASK_TYPES } from "@/lib/utils/constants";
import type { TaskType } from "@/lib/ai/types";

interface TaskTypeSelectorProps {
  value: TaskType;
  onChange: (value: TaskType) => void;
}

export function TaskTypeSelector({ value, onChange }: TaskTypeSelectorProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {(Object.keys(TASK_TYPES) as TaskType[]).map((type) => {
        const { label, emoji, color } = TASK_TYPES[type];
        const isSelected = value === type;
        return (
          <button
            key={type}
            type="button"
            onClick={() => onChange(type)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-medium transition-all",
              isSelected
                ? color + " ring-2 ring-primary/30"
                : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
            )}
          >
            <span>{emoji}</span>
            {label}
          </button>
        );
      })}
    </div>
  );
}
