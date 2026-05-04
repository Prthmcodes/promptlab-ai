import type { Metadata } from "next";
import { OptimizerLayout } from "@/components/optimizer/OptimizerLayout";

export const metadata: Metadata = {
  title: "Optimizer",
  description:
    "Optimize your AI prompts with weakness analysis and 3 improved variants.",
};

export default function OptimizerPage() {
  return <OptimizerLayout />;
}
