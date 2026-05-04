import { AlertTriangleIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { WeaknessItem } from "@/lib/ai/types";
import { cn } from "@/lib/utils";

interface WeaknessAnalysisProps {
  weaknesses: WeaknessItem[];
}

const CATEGORY_LABELS: Record<WeaknessItem["category"], string> = {
  vague: "Vague",
  "missing-context": "Missing Context",
  "weak-instruction": "Weak Instruction",
  "hallucination-risk": "Hallucination Risk",
  "no-output-format": "No Output Format",
};

const SEVERITY_COLOR: Record<WeaknessItem["severity"], string> = {
  high: "text-destructive",
  medium: "text-amber-500",
  low: "text-blue-500",
};

const SEVERITY_BG: Record<WeaknessItem["severity"], string> = {
  high: "bg-destructive/5 border border-destructive/15",
  medium: "bg-amber-500/5 border border-amber-500/15",
  low: "bg-blue-500/5 border border-blue-500/15",
};

export function WeaknessAnalysis({ weaknesses }: WeaknessAnalysisProps) {
  if (weaknesses.length === 0) return null;

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          Weakness Analysis
          <Badge variant="secondary" className="ml-1">
            {weaknesses.length} issue{weaknesses.length !== 1 ? "s" : ""} found
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {weaknesses.map((w) => (
            <div
              key={w.id}
              className={cn(
                "flex gap-3 rounded-xl px-4 py-3",
                SEVERITY_BG[w.severity]
              )}
            >
              <AlertTriangleIcon
                className={cn("mt-0.5 h-4 w-4 shrink-0", SEVERITY_COLOR[w.severity])}
              />
              <div className="flex flex-col gap-1 min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className={cn("text-xs font-semibold", SEVERITY_COLOR[w.severity])}>
                    {CATEGORY_LABELS[w.category]}
                  </span>
                  <Badge variant="outline" className="text-[10px] capitalize py-0 h-4">
                    {w.severity}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{w.description}</p>
                {w.affectedText && (
                  <code className="text-[10px] rounded bg-background/60 px-1.5 py-0.5 font-mono text-muted-foreground w-fit">
                    &ldquo;{w.affectedText}&rdquo;
                  </code>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
