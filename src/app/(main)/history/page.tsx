import type { Metadata } from "next";
import { HistoryPageClient } from "@/components/history/HistoryPageClient";

export const metadata: Metadata = {
  title: "History",
  description: "Browse your past prompt optimization sessions.",
};

export default function HistoryPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">History</h1>
        <p className="mt-2 text-muted-foreground">
          Your past prompt optimization sessions, saved locally in your browser.
          Nothing leaves your device.
        </p>
      </div>
      <HistoryPageClient />
    </div>
  );
}
