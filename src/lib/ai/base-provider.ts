import type { AIProviderInput, AIProviderResponse } from "./types";

export interface AIProvider {
  readonly name: string;
  analyze(input: AIProviderInput): Promise<AIProviderResponse>;
}
