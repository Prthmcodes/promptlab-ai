"use client";

import { useState, useCallback } from "react";
import type { OptimizationResult, TaskType } from "@/lib/ai/types";

type PipelineStage = "analyzing" | "generating" | "scoring" | "comparing";
type OptimizerState = "idle" | "loading" | "complete" | "error";

interface UsePromptOptimizerReturn {
  state: OptimizerState;
  pipelineStage: PipelineStage | null;
  result: OptimizationResult | null;
  error: string | null;
  optimize: (prompt: string, taskType: TaskType) => Promise<void>;
  restore: (result: OptimizationResult) => void;
  reset: () => void;
}

export function usePromptOptimizer(
  onSuccess?: (result: OptimizationResult) => void
): UsePromptOptimizerReturn {
  const [state, setState] = useState<OptimizerState>("idle");
  const [pipelineStage, setPipelineStage] = useState<PipelineStage | null>(null);
  const [result, setResult] = useState<OptimizationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const optimize = useCallback(
    async (prompt: string, taskType: TaskType) => {
      setState("loading");
      setPipelineStage("analyzing");
      setError(null);
      setResult(null);

      try {
        // Dynamic import so the AI layer is only loaded client-side
        const { runOptimizationPipeline } = await import("@/lib/ai");

        const optimizationResult = await runOptimizationPipeline(
          { originalPrompt: prompt, taskType },
          (stage) => setPipelineStage(stage as PipelineStage)
        );

        setPipelineStage("comparing");
        // Brief pause so users see the final stage
        await new Promise((r) => setTimeout(r, 300));

        setResult(optimizationResult);
        setState("complete");
        setPipelineStage(null);
        onSuccess?.(optimizationResult);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "An unexpected error occurred."
        );
        setState("error");
        setPipelineStage(null);
      }
    },
    [onSuccess]
  );

  const restore = useCallback((restoredResult: OptimizationResult) => {
    setResult(restoredResult);
    setState("complete");
    setPipelineStage(null);
    setError(null);
  }, []);

  const reset = useCallback(() => {
    setState("idle");
    setPipelineStage(null);
    setResult(null);
    setError(null);
  }, []);

  return { state, pipelineStage, result, error, optimize, restore, reset };
}
