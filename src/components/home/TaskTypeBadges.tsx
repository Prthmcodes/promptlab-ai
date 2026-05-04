import Link from "next/link";
import { TASK_TYPES } from "@/lib/utils/constants";
import type { TaskType } from "@/lib/ai/types";

export function TaskTypeBadges() {
  return (
    <section className="py-16 border-t border-border/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
        <p className="text-sm font-medium text-muted-foreground mb-6 uppercase tracking-wider">
          Optimized for 6 task types
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {(Object.keys(TASK_TYPES) as TaskType[]).map((type) => {
            const { label, emoji, color } = TASK_TYPES[type];
            return (
              <Link
                key={type}
                href="/optimizer"
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all hover:scale-105 hover:shadow-sm ${color}`}
              >
                <span>{emoji}</span>
                {label}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
