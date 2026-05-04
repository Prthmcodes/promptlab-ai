export type TaskType =
  | "coding"
  | "writing"
  | "business"
  | "study"
  | "image-generation"
  | "data-analysis";

export type VariantStyle = "balanced" | "detailed-expert" | "short-efficient";

export interface WeaknessItem {
  id: string;
  category:
    | "vague"
    | "missing-context"
    | "weak-instruction"
    | "hallucination-risk"
    | "no-output-format";
  severity: "low" | "medium" | "high";
  description: string;
  affectedText?: string;
}

export interface PromptVariant {
  id: string;
  style: VariantStyle;
  label: string;
  prompt: string;
  reasoning: string;
}

export interface PromptScores {
  clarity: number;
  context: number;
  specificity: number;
  outputControl: number;
  overall: number;
}

export interface ScoredVariant extends PromptVariant {
  scores: PromptScores;
  rank: 1 | 2 | 3;
}

export interface BestPromptExplanation {
  winner: VariantStyle;
  headline: string;
  reasons: string[];
  tradeoffs: string;
}

export interface OptimizationResult {
  id: string;
  originalPrompt: string;
  taskType: TaskType;
  timestamp: number;
  weaknesses: WeaknessItem[];
  variants: ScoredVariant[];
  bestExplanation: BestPromptExplanation;
}

export interface AIProviderResponse {
  weaknesses: WeaknessItem[];
  variants: PromptVariant[];
  bestExplanation: BestPromptExplanation;
}

export interface AIProviderInput {
  originalPrompt: string;
  taskType: TaskType;
}
