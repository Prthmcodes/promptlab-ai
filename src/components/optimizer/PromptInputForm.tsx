"use client";

import { useState } from "react";
import { SparklesIcon, LoaderCircleIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { TaskTypeSelector } from "./TaskTypeSelector";
import type { TaskType } from "@/lib/ai/types";
import { MAX_PROMPT_LENGTH } from "@/lib/utils/constants";

interface PromptInputFormProps {
  onSubmit: (prompt: string, taskType: TaskType) => void;
  isLoading: boolean;
}

export function PromptInputForm({ onSubmit, isLoading }: PromptInputFormProps) {
  const [prompt, setPrompt] = useState("");
  const [taskType, setTaskType] = useState<TaskType>("coding");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;
    onSubmit(prompt.trim(), taskType);
  };

  const charsLeft = MAX_PROMPT_LENGTH - prompt.length;
  const isOverLimit = charsLeft < 0;
  const isEmpty = !prompt.trim();

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="prompt-input" className="text-sm font-medium">
            Your prompt
          </Label>
          <span
            className={
              isOverLimit
                ? "text-xs text-destructive"
                : charsLeft < 200
                ? "text-xs text-amber-500"
                : "text-xs text-muted-foreground"
            }
          >
            {charsLeft.toLocaleString()} characters remaining
          </span>
        </div>
        <Textarea
          id="prompt-input"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value.slice(0, MAX_PROMPT_LENGTH + 50))}
          placeholder='e.g. "Write me some code to handle user authentication"'
          className="min-h-[120px] resize-y font-mono text-sm leading-relaxed"
          disabled={isLoading}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label className="text-sm font-medium">Task type</Label>
        <TaskTypeSelector value={taskType} onChange={setTaskType} />
      </div>

      <Button
        type="submit"
        disabled={isEmpty || isOverLimit || isLoading}
        size="lg"
        className="gap-2 self-start"
      >
        {isLoading ? (
          <>
            <LoaderCircleIcon className="h-4 w-4 animate-spin" />
            Optimizing…
          </>
        ) : (
          <>
            <SparklesIcon className="h-4 w-4" />
            Optimize Prompt
          </>
        )}
      </Button>
    </form>
  );
}
