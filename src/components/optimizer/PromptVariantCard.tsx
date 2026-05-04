"use client";

import { useState } from "react";
import { CopyIcon, CheckIcon, ChevronDownIcon, TrophyIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { VARIANT_STYLES } from "@/lib/utils/constants";
import type { ScoredVariant } from "@/lib/ai/types";
import { ScoreDashboard } from "./ScoreDashboard";

interface PromptVariantCardProps {
  variant: ScoredVariant;
  isWinner: boolean;
  onCopy: (text: string) => void;
}

export function PromptVariantCard({
  variant,
  isWinner,
  onCopy,
}: PromptVariantCardProps) {
  const [copied, setCopied] = useState(false);
  const [showReasoning, setShowReasoning] = useState(false);
  const style = VARIANT_STYLES[variant.style];

  const handleCopy = async () => {
    await navigator.clipboard.writeText(variant.prompt);
    onCopy(variant.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card
      className={cn(
        "border-l-4 flex flex-col gap-0 transition-shadow hover:shadow-md",
        style.color,
        isWinner && "ring-2 ring-primary/30"
      )}
    >
      <CardHeader className="pb-3">
        {/* Header row */}
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className={cn("text-xs border-0", style.badgeColor)}>
              {style.label}
            </Badge>
            <Badge variant="outline" className="text-xs">
              #{variant.rank}
            </Badge>
            {isWinner && (
              <Badge className="gap-1 bg-amber-500/10 text-amber-600 dark:text-amber-400 border-0 text-xs">
                <TrophyIcon className="h-3 w-3" />
                Best
              </Badge>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={handleCopy}
            aria-label="Copy prompt"
          >
            {copied ? (
              <CheckIcon className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <CopyIcon className="h-3.5 w-3.5" />
            )}
          </Button>
        </div>

        <p className="text-xs text-muted-foreground">{style.description}</p>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        {/* Prompt text */}
        <ScrollArea className="h-40 w-full rounded-md border border-border/60 bg-muted/40 p-3">
          <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-foreground">
            {variant.prompt}
          </pre>
        </ScrollArea>

        {/* Scores */}
        <ScoreDashboard scores={variant.scores} compact />

        <Separator />

        {/* Reasoning toggle */}
        <button
          type="button"
          onClick={() => setShowReasoning((v) => !v)}
          className="flex w-full items-center justify-between text-left text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
        >
          Why this style?
          <ChevronDownIcon
            className={cn(
              "h-3.5 w-3.5 transition-transform duration-200",
              showReasoning && "rotate-180"
            )}
          />
        </button>
        <AnimatePresence>
          {showReasoning && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden text-xs text-muted-foreground leading-relaxed"
            >
              {variant.reasoning}
            </motion.p>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}
