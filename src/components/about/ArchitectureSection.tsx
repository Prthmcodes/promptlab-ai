import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const PROVIDER_CODE = `// src/lib/ai/base-provider.ts
export interface AIProvider {
  readonly name: string;
  analyze(input: AIProviderInput): Promise<AIProviderResponse>;
}

// src/lib/ai/index.ts
export const activeProvider: AIProvider = new MockProvider();
// Swap in ClaudeProvider here for real AI`;

const SCORING_DIMS = [
  {
    name: "Clarity",
    base: 50,
    bonuses: "Imperative opener, no fillers, ≥2 sentences, structured output",
  },
  {
    name: "Context",
    base: 30,
    bonuses: "Word count ≥30/60, domain keywords, audience mention, examples",
  },
  {
    name: "Specificity",
    base: 40,
    bonuses: "Quantifiers, technical terms, scope constraints, named entities",
  },
  {
    name: "Output Control",
    base: 20,
    bonuses: "Format specified, length constraint, tone/style, role assignment",
  },
];

export function ArchitectureSection() {
  return (
    <div className="flex flex-col gap-8">
      {/* Provider abstraction */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Provider Abstraction</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="text-sm text-muted-foreground">
            All AI logic sits behind an <code className="font-mono text-xs bg-muted px-1 py-0.5 rounded">AIProvider</code> interface. Swapping the
            mock provider for Claude or OpenAI requires changing exactly one
            line in <code className="font-mono text-xs bg-muted px-1 py-0.5 rounded">src/lib/ai/index.ts</code>.
          </p>
          <pre className="overflow-x-auto rounded-lg bg-muted p-4 text-xs font-mono leading-relaxed">
            {PROVIDER_CODE}
          </pre>
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline">MockProvider — built-in</Badge>
            <Badge variant="secondary">ClaudeProvider — plug-in ready</Badge>
            <Badge variant="secondary">OpenAIProvider — plug-in ready</Badge>
          </div>
        </CardContent>
      </Card>

      {/* Scoring algorithm */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Scoring Algorithm</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className="text-sm text-muted-foreground">
            Each prompt is scored across 4 heuristic dimensions. Every
            dimension uses a base score with additive bonuses capped at 100.{" "}
            <code className="font-mono text-xs bg-muted px-1 py-0.5 rounded">overall = mean(clarity, context, specificity, outputControl)</code>
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 pr-4 font-medium text-foreground">
                    Dimension
                  </th>
                  <th className="text-left py-2 pr-4 font-medium text-foreground">
                    Base
                  </th>
                  <th className="text-left py-2 font-medium text-foreground">
                    Key bonuses
                  </th>
                </tr>
              </thead>
              <tbody>
                {SCORING_DIMS.map((d) => (
                  <tr
                    key={d.name}
                    className="border-b border-border/60 last:border-0"
                  >
                    <td className="py-2.5 pr-4 font-medium text-foreground whitespace-nowrap">
                      {d.name}
                    </td>
                    <td className="py-2.5 pr-4 font-mono text-xs text-muted-foreground">
                      {d.base}
                    </td>
                    <td className="py-2.5 text-xs text-muted-foreground">
                      {d.bonuses}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-muted-foreground">
            Score color thresholds:{" "}
            <span className="text-red-500 font-medium">Red &lt; 50</span> ·{" "}
            <span className="text-amber-500 font-medium">Amber 50–74</span> ·{" "}
            <span className="text-emerald-500 font-medium">Green ≥ 75</span>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
