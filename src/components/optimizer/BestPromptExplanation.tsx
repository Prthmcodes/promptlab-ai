"use client";

import { useState } from "react";
import { TrophyIcon, CheckIcon, CopyIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { VARIANT_STYLES } from "@/lib/utils/constants";
import type { BestPromptExplanation as BestExplanationType, ScoredVariant } from "@/lib/ai/types";

interface BestPromptExplanationProps {
  explanation: BestExplanationType;
  winnerVariant: ScoredVariant;
}

export function BestPromptExplanation({
  explanation,
  winnerVariant,
}: BestPromptExplanationProps) {
  const [copied, setCopied] = useState(false);
  const style = VARIANT_STYLES[explanation.winner];

  const handleCopy = async () => {
    await navigator.clipboard.writeText(winnerVariant.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="border-amber-500/30 bg-amber-500/5 dark:bg-amber-500/5">
      <CardHeader className="pb-3">
        <CardTitle className="flex flex-wrap items-center gap-3 text-base">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-500/20">
            <TrophyIcon className="h-4 w-4 text-amber-500" />
          </div>
          <div>
            <p className="font-semibold">{explanation.headline}</p>
            <div className="flex items-center gap-2 mt-0.5">
              <Badge className={`text-xs border-0 ${style.badgeColor}`}>
                {style.label}
              </Badge>
              <span className="text-xs text-muted-foreground">
                scored {winnerVariant.scores.overall}/100 overall
              </span>
            </div>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <ul className="flex flex-col gap-2">
          {explanation.reasons.map((reason, i) => (
            <li key={i} className="flex items-start gap-2 text-sm">
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              {reason}
            </li>
          ))}
        </ul>

        <p className="text-sm text-muted-foreground leading-relaxed border-t border-border/60 pt-4">
          {explanation.tradeoffs}
        </p>

        <Button
          onClick={handleCopy}
          variant="outline"
          className="gap-2 self-start"
        >
          {copied ? (
            <>
              <CheckIcon className="h-4 w-4 text-emerald-500" />
              Copied!
            </>
          ) : (
            <>
              <CopyIcon className="h-4 w-4" />
              Use this prompt
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
