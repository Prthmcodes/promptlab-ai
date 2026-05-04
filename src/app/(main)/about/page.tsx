import type { Metadata } from "next";
import { Separator } from "@/components/ui/separator";
import { PipelineDiagram } from "@/components/about/PipelineDiagram";
import { TechStackGrid } from "@/components/about/TechStackGrid";
import { ArchitectureSection } from "@/components/about/ArchitectureSection";

export const metadata: Metadata = {
  title: "About",
  description: "AI pipeline architecture and tech stack behind PromptLab AI.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-3xl font-bold tracking-tight">
          About & Architecture
        </h1>
        <p className="mt-2 text-muted-foreground max-w-2xl">
          PromptLab AI uses a layered pipeline with a clean provider abstraction
          that makes swapping the mock engine for a real Claude or OpenAI API a
          one-line change.
        </p>
      </div>

      {/* Pipeline */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-6">AI Pipeline</h2>
        <div className="rounded-xl border border-border/60 bg-muted/30 p-6">
          <PipelineDiagram />
          <p className="mt-4 text-sm text-muted-foreground text-center">
            Each stage corresponds to a TypeScript interface. The pipeline runs
            entirely client-side with the mock provider — no server needed.
          </p>
        </div>
      </section>

      <Separator className="mb-12" />

      {/* Architecture */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-6">Architecture</h2>
        <ArchitectureSection />
      </section>

      <Separator className="mb-12" />

      {/* Tech stack */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-6">Tech Stack</h2>
        <TechStackGrid />
      </section>

      <Separator className="mb-12" />

      {/* Future roadmap */}
      <section>
        <h2 className="text-xl font-semibold mb-4">What&apos;s next</h2>
        <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
          {[
            "Phase 7: Real Claude API integration via ClaudeProvider",
            "Prompt version diffing — compare your original vs optimized side-by-side",
            "Batch optimization — submit multiple prompts at once",
            "Export to PDF or Markdown",
            "User accounts with cloud sync (Supabase)",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              {item}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
