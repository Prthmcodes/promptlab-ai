"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { VARIANT_STYLES } from "@/lib/utils/constants";
import type { ScoredVariant, VariantStyle } from "@/lib/ai/types";
import { PromptVariantCard } from "./PromptVariantCard";

interface ComparisonGridProps {
  variants: ScoredVariant[];
  winnerStyle: VariantStyle;
  onCopy: (text: string) => void;
}

export function ComparisonGrid({
  variants,
  winnerStyle,
  onCopy,
}: ComparisonGridProps) {
  const sorted = [...variants].sort((a, b) => a.rank - b.rank);

  return (
    <>
      {/* Desktop: 3-column grid */}
      <div className="hidden lg:grid lg:grid-cols-3 gap-4">
        {sorted.map((v) => (
          <PromptVariantCard
            key={v.id}
            variant={v}
            isWinner={v.style === winnerStyle}
            onCopy={onCopy}
          />
        ))}
      </div>

      {/* Mobile / tablet: tabs */}
      <div className="lg:hidden">
        <Tabs defaultValue={sorted[0]?.style}>
          <TabsList className="grid w-full grid-cols-3 mb-4">
            {sorted.map((v) => (
              <TabsTrigger key={v.style} value={v.style} className="text-xs">
                {VARIANT_STYLES[v.style].label}
              </TabsTrigger>
            ))}
          </TabsList>
          {sorted.map((v) => (
            <TabsContent key={v.style} value={v.style}>
              <PromptVariantCard
                variant={v}
                isWinner={v.style === winnerStyle}
                onCopy={onCopy}
              />
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </>
  );
}
