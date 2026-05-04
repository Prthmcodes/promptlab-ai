"use client";

import { useCallback, useEffect, useState } from "react";
import { AlertCircleIcon, RefreshCwIcon, MenuIcon } from "lucide-react";
import { OptimizerSidebar } from "./OptimizerSidebar";
import { WelcomeHero } from "./WelcomeHero";
import { InputDock } from "./InputDock";
import { LoadingPipeline } from "./LoadingPipeline";
import { WeaknessAnalysis } from "./WeaknessAnalysis";
import { ComparisonGrid } from "./ComparisonGrid";
import { BestPromptExplanation } from "./BestPromptExplanation";
import { ThinkingBubble } from "./ThinkingBubble";
import { usePromptOptimizer } from "@/hooks/usePromptOptimizer";
import { useHistory } from "@/hooks/useHistory";
import type { OptimizationResult, TaskType } from "@/lib/ai/types";
import type { HistoryEntry } from "@/lib/storage/types";

export function OptimizerLayout() {
  const { addEntry } = useHistory();
  const [sidebarMobileOpen, setSidebarMobileOpen] = useState(false);

  /* Prompt + task type live here so InputDock is controlled */
  const [prompt, setPrompt] = useState("");
  const [taskType, setTaskType] = useState<TaskType>("coding");
  const [isTyping, setIsTyping] = useState(false);

  const handleSuccess = useCallback(
    (result: OptimizationResult) => {
      addEntry(result);
    },
    [addEntry]
  );

  const { state, pipelineStage, result, error, optimize, restore, reset } =
    usePromptOptimizer(handleSuccess);

  /* Pick up a session restored from sidebar history clicks */
  useEffect(() => {
    const raw = sessionStorage.getItem("promptlab_restore");
    if (!raw) return;
    sessionStorage.removeItem("promptlab_restore");
    try {
      restore(JSON.parse(raw));
    } catch {
      /* malformed — ignore */
    }
  }, [restore]);

  /* Pre-fill from ?prompt=...&task=... query params (home page starter links) */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlPrompt = params.get("prompt");
    const urlTask = params.get("task") as TaskType | null;
    if (urlPrompt) {
      setPrompt(decodeURIComponent(urlPrompt));
      if (urlTask) setTaskType(urlTask);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const winnerVariant = result?.variants.find(
    (v) => v.style === result.bestExplanation.winner
  );

  const isLoading = state === "loading";

  /* "New session" resets both optimizer state and the input */
  const handleNewSession = () => {
    reset();
    setPrompt("");
    setIsTyping(false);
  };

  /* Sidebar history click → restore that entry's result */
  const handleRestoreEntry = (entry: HistoryEntry) => {
    restore(entry.result);
  };

  /* Starter prompt chip → populate input (don't auto-submit) */
  const handleStarterPrompt = (starterPrompt: string, starterTaskType: TaskType) => {
    setPrompt(starterPrompt);
    setTaskType(starterTaskType);
  };

  const handleSubmit = () => {
    if (!prompt.trim() || isLoading) return;
    optimize(prompt.trim(), taskType);
  };

  return (
    <div className="flex h-full w-full overflow-hidden">
      {/* ── Sidebar ───────────────────────────────── */}
      <OptimizerSidebar
        onNewSession={handleNewSession}
        onRestoreEntry={handleRestoreEntry}
        mobileOpen={sidebarMobileOpen}
        onMobileClose={() => setSidebarMobileOpen(false)}
      />

      {/* ── Main column ───────────────────────────── */}
      <div className="flex flex-1 flex-col min-w-0">
        {/* Top bar */}
        <div className="flex shrink-0 items-center justify-between border-b border-border/40 bg-background/60 px-4 py-2.5 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            {/* Mobile sidebar toggle */}
            <button
              onClick={() => setSidebarMobileOpen(true)}
              className="md:hidden flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            >
              <MenuIcon className="h-4 w-4" />
            </button>
            <span className="text-sm font-semibold">Prompt Optimizer</span>
            {state === "complete" && (
              <button
                onClick={handleNewSession}
                className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                <RefreshCwIcon className="h-3 w-3" />
                New
              </button>
            )}
          </div>
          <div className="flex items-center gap-3">
            <ThinkingBubble active={isTyping || isLoading} />
            <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
              Mock
            </span>
          </div>
        </div>

        {/* Thread / content area */}
        <div className="flex-1 overflow-y-auto">
          {/* Idle — welcome hero */}
          {state === "idle" && (
            <WelcomeHero onStarterPrompt={handleStarterPrompt} />
          )}

          {/* Loading — pipeline stages */}
          {state === "loading" && (
            <div className="mx-auto max-w-2xl px-6 py-10">
              <LoadingPipeline stage={pipelineStage} />
            </div>
          )}

          {/* Error */}
          {state === "error" && error && (
            <div className="mx-auto max-w-2xl px-6 py-10">
              <div className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4">
                <AlertCircleIcon className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
                <div>
                  <p className="text-sm font-medium">Something went wrong</p>
                  <p className="mt-1 text-sm text-muted-foreground">{error}</p>
                </div>
              </div>
            </div>
          )}

          {/* Complete — results */}
          {state === "complete" && result && (
            <div className="mx-auto max-w-5xl px-6 py-8 flex flex-col gap-6">
              <WeaknessAnalysis weaknesses={result.weaknesses} />
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  3 Optimized Variants
                </p>
                <ComparisonGrid
                  variants={result.variants}
                  winnerStyle={result.bestExplanation.winner}
                  onCopy={() => {}}
                />
              </div>
              {winnerVariant && (
                <BestPromptExplanation
                  explanation={result.bestExplanation}
                  winnerVariant={winnerVariant}
                />
              )}
            </div>
          )}
        </div>

        {/* Bottom input dock */}
        <InputDock
          prompt={prompt}
          taskType={taskType}
          isLoading={isLoading}
          onPromptChange={setPrompt}
          onTaskTypeChange={setTaskType}
          onSubmit={handleSubmit}
          onTypingChange={setIsTyping}
        />
      </div>
    </div>
  );
}
