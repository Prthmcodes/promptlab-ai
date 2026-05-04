import type { TaskType } from "@/lib/ai/types";

export const APP_NAME = "PromptLab AI";
export const HISTORY_STORAGE_KEY = "promptlab_history";
export const HISTORY_SCHEMA_VERSION = 1;
export const MAX_HISTORY_ENTRIES = 50;
export const MAX_PROMPT_LENGTH = 2000;
export const MOCK_DELAY_MS = 1800;

export const TASK_TYPES: Record<
  TaskType,
  { label: string; emoji: string; description: string; color: string }
> = {
  coding: {
    label: "Coding",
    emoji: "💻",
    description: "Functions, APIs, debugging, code review",
    color: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
  },
  writing: {
    label: "Writing",
    emoji: "✍️",
    description: "Articles, essays, blogs, copy",
    color:
      "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  },
  business: {
    label: "Business",
    emoji: "📊",
    description: "Proposals, strategy, reports, emails",
    color:
      "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  },
  study: {
    label: "Study / Learning",
    emoji: "📚",
    description: "Explanations, quizzes, summaries",
    color:
      "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
  },
  "image-generation": {
    label: "Image Generation",
    emoji: "🎨",
    description: "Stable Diffusion, Midjourney, DALL-E",
    color: "bg-pink-500/10 text-pink-600 dark:text-pink-400 border-pink-500/20",
  },
  "data-analysis": {
    label: "Data Analysis",
    emoji: "📈",
    description: "Datasets, trends, statistics, visualizations",
    color: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
  },
};

export const VARIANT_STYLES = {
  balanced: {
    label: "Balanced",
    color: "border-l-blue-500",
    badgeColor: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    description: "A well-rounded prompt with good detail and brevity",
  },
  "detailed-expert": {
    label: "Detailed Expert",
    color: "border-l-violet-500",
    badgeColor: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    description: "Comprehensive with role, constraints, and output format",
  },
  "short-efficient": {
    label: "Short Efficient",
    color: "border-l-emerald-500",
    badgeColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    description: "Minimal tokens, direct and to the point",
  },
} as const;

export const SCORE_LABELS = {
  clarity: "Clarity",
  context: "Context",
  specificity: "Specificity",
  outputControl: "Output Control",
  overall: "Overall",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/optimizer", label: "Optimizer" },
  { href: "/history", label: "History" },
  { href: "/about", label: "About" },
] as const;
