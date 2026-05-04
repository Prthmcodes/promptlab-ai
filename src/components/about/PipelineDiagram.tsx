const STEPS = [
  {
    num: "1",
    label: "Input",
    sublabel: "AIProviderInput — originalPrompt + taskType",
    accent: "bg-blue-500/10 border-blue-500/20 text-blue-500",
  },
  {
    num: "2",
    label: "Weakness Analyzer",
    sublabel: "Detects vague language, missing context, hallucination risks → WeaknessItem[]",
    accent: "bg-red-500/10 border-red-500/20 text-red-500",
  },
  {
    num: "3",
    label: "Variant Generator",
    sublabel: "Produces Balanced, Detailed Expert, Short Efficient → PromptVariant[]",
    accent: "bg-violet-500/10 border-violet-500/20 text-violet-500",
  },
  {
    num: "4",
    label: "Heuristic Scorer",
    sublabel: "Scores 4 dimensions (Clarity, Context, Specificity, OutputControl) → PromptScores",
    accent: "bg-amber-500/10 border-amber-500/20 text-amber-500",
  },
  {
    num: "5",
    label: "Comparator",
    sublabel: "Ranks variants by overall score, picks the winner → ScoredVariant[]",
    accent: "bg-emerald-500/10 border-emerald-500/20 text-emerald-500",
  },
  {
    num: "6",
    label: "OptimizationResult",
    sublabel: "Assembled result saved to localStorage history",
    accent: "bg-primary/10 border-primary/20 text-primary",
  },
];

export function PipelineDiagram() {
  return (
    <div className="flex flex-col gap-0">
      {STEPS.map((step, i) => (
        <div key={step.num} className="flex gap-4">
          {/* Left: number circle + connector */}
          <div className="flex flex-col items-center">
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${step.accent}`}
            >
              {step.num}
            </div>
            {i < STEPS.length - 1 && (
              <div className="w-px flex-1 bg-border/60 my-1" />
            )}
          </div>

          {/* Right: label + sublabel */}
          <div className="pb-6 pt-1 min-w-0">
            <p className="text-sm font-semibold text-foreground">{step.label}</p>
            <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
              {step.sublabel}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
