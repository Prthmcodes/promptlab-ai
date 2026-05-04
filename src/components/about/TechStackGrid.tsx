const STACK = [
  {
    name: "Next.js 16",
    description: "App Router, Server Components, file-based routing",
    detail: "Framework",
  },
  {
    name: "TypeScript 5",
    description: "Strict mode, discriminated unions, full type safety",
    detail: "Language",
  },
  {
    name: "Tailwind CSS v4",
    description: "CSS-first configuration, dark mode via class strategy",
    detail: "Styling",
  },
  {
    name: "shadcn/ui + Base UI",
    description: "Accessible headless components built on Radix primitives",
    detail: "Components",
  },
  {
    name: "Framer Motion",
    description: "Pipeline animations, score bar entrances, page transitions",
    detail: "Animation",
  },
  {
    name: "next-themes",
    description: "SSR-safe dark/light mode with system preference detection",
    detail: "Theming",
  },
  {
    name: "nanoid",
    description: "Compact, URL-safe unique IDs for results and history entries",
    detail: "Utility",
  },
  {
    name: "localStorage",
    description: "Versioned JSON schema, SSR-safe, max 50 entries",
    detail: "Storage",
  },
];

export function TechStackGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {STACK.map((item) => (
        <div
          key={item.name}
          className="rounded-xl border border-border/60 bg-background p-4 flex flex-col gap-2 hover:shadow-md transition-shadow"
        >
          <div className="flex items-start justify-between">
            <p className="font-semibold text-sm text-foreground">{item.name}</p>
            <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground bg-muted rounded px-1.5 py-0.5">
              {item.detail}
            </span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {item.description}
          </p>
        </div>
      ))}
    </div>
  );
}
