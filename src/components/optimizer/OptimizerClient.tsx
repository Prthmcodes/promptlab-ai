"use client";

import { useCallback, useEffect } from "react";
import { RefreshCwIcon, AlertCircleIcon, SparklesIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { PromptInputForm } from "./PromptInputForm";
import { WeaknessAnalysis } from "./WeaknessAnalysis";
import { ComparisonGrid } from "./ComparisonGrid";
import { BestPromptExplanation } from "./BestPromptExplanation";
import { LoadingPipeline } from "./LoadingPipeline";
import { usePromptOptimizer } from "@/hooks/usePromptOptimizer";
import { useHistory } from "@/hooks/useHistory";
import type { OptimizationResult } from "@/lib/ai/types";

export function OptimizerClient() {
  const { addEntry } = useHistory();

  const handleSuccess = useCallback(
    (result: OptimizationResult) => {
      addEntry(result);
    },
    [addEntry]
  );

  const { state, pipelineStage, result, error, optimize, restore, reset } =
    usePromptOptimizer(handleSuccess);

  // Pick up a session restored from the History page
  useEffect(() => {
    const raw = sessionStorage.getItem("promptlab_restore");
    if (!raw) return;
    sessionStorage.removeItem("promptlab_restore");
    try {
      const parsed = JSON.parse(raw);
      restore(parsed);
    } catch {
      // malformed — ignore
    }
  }, [restore]);

  const winnerVariant = result?.variants.find(
    (v) => v.style === result.bestExplanation.winner
  );

  const isLoading = state === "loading";

  return (
    <div className="flex flex-col gap-8">
      {/* 2-column top section */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-5">
        {/* Left — input form */}
        <Card>
          <CardContent className="pt-6">
            <PromptInputForm onSubmit={optimize} isLoading={isLoading} />
          </CardContent>
        </Card>

        {/* Right — pipeline sidebar */}
        <Card className="flex flex-col">
          <CardContent className="flex-1 pt-6">
            {!isLoading ? (
              /* Idle / error / complete state — show ready panel */
              <div className="flex flex-col items-center justify-center h-full min-h-[200px] gap-4 text-center py-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20">
                  <SparklesIcon className="h-7 w-7 text-primary" />
                </div>
                <div className="flex flex-col gap-1.5">
                  <p className="font-semibold text-foreground">
                    {state === "complete" ? "Pipeline complete" : "Ready to optimize"}
                  </p>
                  <p className="text-sm text-muted-foreground max-w-[240px]">
                    {state === "complete"
                      ? "Submit a new prompt to run another analysis."
                      : "Paste your prompt on the left and hit Optimize to run the AI pipeline."}
                  </p>
                </div>
                {state === "complete" && (
                  <Button variant="outline" size="sm" onClick={reset} className="gap-2 mt-1">
                    <RefreshCwIcon className="h-3.5 w-3.5" />
                    New prompt
                  </Button>
                )}
              </div>
            ) : (
              /* Active pipeline */
              <div className="flex flex-col gap-2">
                <p className="text-sm font-medium text-muted-foreground mb-1">
                  Running pipeline…
                </p>
                <LoadingPipeline stage={pipelineStage} />
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Error state */}
      {state === "error" && error && (
        <Card className="border-destructive/30 bg-destructive/5">
          <CardContent className="flex items-start gap-3 pt-6">
            <AlertCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
            <div className="flex flex-col gap-2">
              <p className="text-sm font-medium">Something went wrong</p>
              <p className="text-sm text-muted-foreground">{error}</p>
              <Button variant="outline" size="sm" onClick={reset} className="gap-2 self-start mt-1">
                <RefreshCwIcon className="h-3.5 w-3.5" />
                Try again
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Results */}
      {state === "complete" && result && (
        <>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Results</h2>
          </div>

          <WeaknessAnalysis weaknesses={result.weaknesses} />

          <Separator />

          <div>
            <h3 className="text-base font-semibold mb-4">3 Optimized Variants</h3>
            <ComparisonGrid
              variants={result.variants}
              winnerStyle={result.bestExplanation.winner}
              onCopy={() => {}}
            />
          </div>

          <Separator />

          {winnerVariant && (
            <BestPromptExplanation
              explanation={result.bestExplanation}
              winnerVariant={winnerVariant}
            />
          )}
        </>
      )}
    </div>
  );
}
