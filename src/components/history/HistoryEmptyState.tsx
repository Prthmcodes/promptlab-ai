import Link from "next/link";
import { ClockIcon, SparklesIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HistoryEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
        <ClockIcon className="h-7 w-7 text-muted-foreground" />
      </div>
      <h2 className="text-lg font-semibold">No history yet</h2>
      <p className="mt-2 text-sm text-muted-foreground max-w-xs">
        Your optimization sessions will appear here once you start using the
        Optimizer.
      </p>
      <Button render={<Link href="/optimizer" />} className="mt-6 gap-2">
        <SparklesIcon className="h-4 w-4" />
        Try the Optimizer
      </Button>
    </div>
  );
}
