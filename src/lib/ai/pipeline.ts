import { nanoid } from "nanoid";
import { scoreAllVariants, assignRanks } from "@/lib/scoring/scorer";
import type { AIProviderInput, OptimizationResult } from "./types";

type StageCallback = (
  stage: "analyzing" | "generating" | "scoring" | "comparing"
) => void;

export async function runOptimizationPipeline(
  input: AIProviderInput,
  onStageChange?: StageCallback
): Promise<OptimizationResult> {
  // Dynamic import to allow provider to be swapped at runtime
  const { activeProvider } = await import("./index");

  onStageChange?.("analyzing");
  const raw = await activeProvider.analyze(input);

  onStageChange?.("scoring");
  const scored = scoreAllVariants(raw.variants, input.taskType);

  onStageChange?.("comparing");
  const ranked = assignRanks(scored);

  return {
    id: nanoid(),
    originalPrompt: input.originalPrompt,
    taskType: input.taskType,
    timestamp: Date.now(),
    weaknesses: raw.weaknesses,
    variants: ranked,
    bestExplanation: raw.bestExplanation,
  };
}
