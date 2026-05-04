"use client";

import { useRef, useEffect } from "react";
import { ArrowUpIcon, LoaderCircleIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { TASK_TYPES, MAX_PROMPT_LENGTH } from "@/lib/utils/constants";
import type { TaskType } from "@/lib/ai/types";

interface InputDockProps {
  prompt: string;
  taskType: TaskType;
  isLoading: boolean;
  onPromptChange: (v: string) => void;
  onTaskTypeChange: (v: TaskType) => void;
  onSubmit: () => void;
  onTypingChange: (typing: boolean) => void;
}

export function InputDock({
  prompt,
  taskType,
  isLoading,
  onPromptChange,
  onTaskTypeChange,
  onSubmit,
  onTypingChange,
}: InputDockProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const charsLeft = MAX_PROMPT_LENGTH - prompt.length;
  const canSubmit = prompt.trim().length > 0 && !isLoading && charsLeft >= 0;

  /* Auto-resize textarea */
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 200) + "px";
  }, [prompt]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (canSubmit) onSubmit();
    }
  };

  return (
    <div className="shrink-0 border-t border-border/40 bg-background/80 backdrop-blur-sm">
      {/* Task type row */}
      <div className="flex flex-wrap gap-1.5 px-4 pt-3 pb-2">
        {(Object.keys(TASK_TYPES) as TaskType[]).map((t) => {
          const { label, emoji, color } = TASK_TYPES[t];
          const active = taskType === t;
          return (
            <button
              key={t}
              type="button"
              onClick={() => onTaskTypeChange(t)}
              className={cn(
                "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition-all",
                active
                  ? cn(color, "ring-1 ring-primary/20")
                  : "border-border/50 text-muted-foreground hover:border-primary/30 hover:text-foreground"
              )}
            >
              <span>{emoji}</span>
              {label}
            </button>
          );
        })}
      </div>

      {/* Input row */}
      <div className="flex items-end gap-2 px-4 pb-4">
        <div className="relative flex-1">
          <textarea
            ref={textareaRef}
            value={prompt}
            onChange={(e) => {
              const v = e.target.value.slice(0, MAX_PROMPT_LENGTH + 50);
              onPromptChange(v);
              onTypingChange(v.length > 0);
            }}
            onBlur={() => onTypingChange(false)}
            onKeyDown={handleKeyDown}
            placeholder='e.g. "Write me some code to handle user authentication"'
            disabled={isLoading}
            rows={1}
            className="w-full resize-none rounded-xl border border-border/50 bg-card px-4 py-3 pr-12 font-mono text-sm leading-relaxed placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none focus:ring-2 focus:ring-primary/10 disabled:opacity-50 transition-all"
            style={{ minHeight: 48, maxHeight: 200 }}
          />
          {/* Char counter inside textarea */}
          <span
            className={cn(
              "pointer-events-none absolute bottom-2.5 right-3 font-mono text-[10px]",
              charsLeft < 200 ? "text-amber-500" : "text-muted-foreground/40"
            )}
          >
            {charsLeft.toLocaleString()}
          </span>
        </div>

        {/* Send button */}
        <button
          type="button"
          onClick={onSubmit}
          disabled={!canSubmit}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-all hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isLoading ? (
            <LoaderCircleIcon className="h-4 w-4 animate-spin" />
          ) : (
            <ArrowUpIcon className="h-4 w-4" />
          )}
        </button>
      </div>

      <p className="pb-2 text-center text-[10px] text-muted-foreground/50">
        Enter ↵ to send · Shift+Enter for newline
      </p>
    </div>
  );
}
