import type { TaskType, VariantStyle } from "@/lib/ai/types";
import { TASK_TYPES, VARIANT_STYLES } from "./constants";

export function formatRelativeTime(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (seconds < 60) return "just now";
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? "" : "s"} ago`;
  if (hours < 24) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  if (days < 7) return `${days} day${days === 1 ? "" : "s"} ago`;
  return formatDate(timestamp);
}

export function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function truncatePrompt(prompt: string, max = 100): string {
  if (prompt.length <= max) return prompt;
  return prompt.slice(0, max).trimEnd() + "…";
}

export function taskTypeLabel(taskType: TaskType): string {
  return TASK_TYPES[taskType]?.label ?? taskType;
}

export function variantStyleLabel(style: VariantStyle): string {
  return VARIANT_STYLES[style]?.label ?? style;
}

export function scoreToColor(score: number): "red" | "yellow" | "green" {
  if (score < 50) return "red";
  if (score < 75) return "yellow";
  return "green";
}

export function scoreToTailwind(score: number): string {
  if (score < 50)
    return "bg-red-500 dark:bg-red-500";
  if (score < 75)
    return "bg-amber-500 dark:bg-amber-500";
  return "bg-emerald-500 dark:bg-emerald-500";
}
