import {
  SearchIcon,
  WandSparklesIcon,
  BarChart3Icon,
  LayoutGridIcon,
  ClockIcon,
  BrainIcon,
} from "lucide-react";

const FEATURES = [
  {
    icon: SearchIcon,
    title: "Weakness Detection",
    description:
      "Automatically flags vague language, missing context, weak instructions, hallucination risks, and absent output format.",
    color: "text-red-500 bg-red-500/10",
  },
  {
    icon: WandSparklesIcon,
    title: "3 Optimized Variants",
    description:
      "Balanced for everyday use, Detailed Expert for high-stakes tasks, and Short Efficient for token-conscious contexts.",
    color: "text-violet-500 bg-violet-500/10",
  },
  {
    icon: BarChart3Icon,
    title: "Multi-Dimension Scoring",
    description:
      "Each prompt is scored 0–100 on Clarity, Context, Specificity, and Output Control using heuristic analysis.",
    color: "text-blue-500 bg-blue-500/10",
  },
  {
    icon: LayoutGridIcon,
    title: "Side-by-Side Comparison",
    description:
      "Compare all three variants in a responsive grid. The winner is called out with a full explanation and trade-offs.",
    color: "text-emerald-500 bg-emerald-500/10",
  },
  {
    icon: ClockIcon,
    title: "Session History",
    description:
      "Every optimization is saved locally in your browser. Filter by task type, search past prompts, or restore any session.",
    color: "text-amber-500 bg-amber-500/10",
  },
  {
    icon: BrainIcon,
    title: "Task-Type Intelligence",
    description:
      "6 task types with domain-specific vocabulary, scoring weights, and mock templates tailored to each use case.",
    color: "text-cyan-500 bg-cyan-500/10",
  },
];

export function FeatureGrid() {
  return (
    <section className="py-20 border-t border-border/60 bg-muted/20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight">
            Everything you need to write better prompts
          </h2>
          <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
            Built for prompt engineers, developers, and anyone who uses AI
            tools daily.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="flex flex-col gap-3 rounded-xl border border-border/60 bg-background p-6 transition-shadow hover:shadow-md"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${f.color}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{f.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                    {f.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
