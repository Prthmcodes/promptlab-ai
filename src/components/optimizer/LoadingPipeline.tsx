"use client";

import { motion } from "framer-motion";
import {
  SearchIcon,
  WandSparklesIcon,
  BarChart3Icon,
  GitCompareArrowsIcon,
  CheckCircleIcon,
  LoaderCircleIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

type PipelineStage = "analyzing" | "generating" | "scoring" | "comparing";

interface LoadingPipelineProps {
  stage: PipelineStage | null;
}

const STAGES: {
  key: PipelineStage;
  label: string;
  sublabel: string;
  icon: React.ElementType;
}[] = [
  {
    key: "analyzing",
    label: "Analyzing weaknesses",
    sublabel: "Detecting vague language and missing context",
    icon: SearchIcon,
  },
  {
    key: "generating",
    label: "Generating variants",
    sublabel: "Creating Balanced, Expert, and Efficient versions",
    icon: WandSparklesIcon,
  },
  {
    key: "scoring",
    label: "Scoring prompts",
    sublabel: "Measuring clarity, context, specificity & output control",
    icon: BarChart3Icon,
  },
  {
    key: "comparing",
    label: "Comparing & ranking",
    sublabel: "Picking the best prompt for your task type",
    icon: GitCompareArrowsIcon,
  },
];

function stageIndex(stage: PipelineStage | null): number {
  if (!stage) return -1;
  return STAGES.findIndex((s) => s.key === stage);
}

export function LoadingPipeline({ stage }: LoadingPipelineProps) {
  const currentIdx = stageIndex(stage);

  return (
    <div className="flex flex-col gap-3 py-4">
      {STAGES.map((s, i) => {
        const isDone = i < currentIdx;
        const isActive = i === currentIdx;
        const isPending = i > currentIdx;
        const Icon = s.icon;

        return (
          <motion.div
            key={s.key}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08, duration: 0.25 }}
            className={cn(
              "flex items-start gap-3 rounded-lg px-4 py-3 transition-colors",
              isActive && "bg-primary/8 border border-primary/20",
              isDone && "opacity-60",
              isPending && "opacity-40"
            )}
          >
            {/* Icon */}
            <div
              className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border",
                isDone &&
                  "border-emerald-500/30 bg-emerald-500/10 text-emerald-500",
                isActive && "border-primary/30 bg-primary/10 text-primary",
                isPending && "border-border bg-muted text-muted-foreground"
              )}
            >
              {isDone ? (
                <CheckCircleIcon className="h-4 w-4" />
              ) : isActive ? (
                <LoaderCircleIcon className="h-4 w-4 animate-spin" />
              ) : (
                <Icon className="h-4 w-4" />
              )}
            </div>

            {/* Text */}
            <div className="flex flex-col gap-0.5">
              <p
                className={cn(
                  "text-sm font-medium",
                  isActive ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {s.label}
              </p>
              <p className="text-xs text-muted-foreground">{s.sublabel}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
