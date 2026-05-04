import { MockProvider } from "./mock-provider";
import type { AIProvider } from "./base-provider";

export const activeProvider: AIProvider = new MockProvider();

export { runOptimizationPipeline } from "./pipeline";
export type { AIProvider } from "./base-provider";

// To plug in the Claude API (Phase 7):
// 1. Create src/lib/ai/claude-provider.ts implementing AIProvider
// 2. import { ClaudeProvider } from "./claude-provider"
// 3. Replace: export const activeProvider: AIProvider = new ClaudeProvider()
// 4. Add ANTHROPIC_API_KEY to .env.local
