const STEPS = [
  {
    number: "01",
    title: "Paste your prompt",
    description:
      "Drop any prompt and pick a task type — coding, writing, business, study, image generation, or data analysis.",
  },
  {
    number: "02",
    title: "AI analyzes & generates",
    description:
      "The pipeline detects weaknesses, then produces three optimized variants: Balanced, Detailed Expert, and Short Efficient.",
  },
  {
    number: "03",
    title: "Pick the winner",
    description:
      "Each variant is scored on Clarity, Context, Specificity, and Output Control. Copy the best prompt with one click.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-20 border-t border-border/60">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight">How it works</h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            Three steps from weak prompt to expert-level output.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="relative overflow-hidden rounded-2xl border border-border/60 bg-card px-6 pt-6 pb-7"
            >
              {/* Large background number */}
              <span
                className="absolute top-3 right-4 font-mono text-7xl font-bold text-foreground/[0.06] select-none leading-none"
                aria-hidden
              >
                {step.number}
              </span>

              {/* Step badge */}
              <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary mb-4">
                Step {step.number}
              </span>

              <h3 className="font-semibold text-foreground mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
