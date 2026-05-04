"use client";

import { useState } from "react";
import Link from "next/link";
import {
  PanelLeftCloseIcon,
  PanelLeftOpenIcon,
  PlusIcon,
  SearchIcon,
  InfoIcon,
  XIcon,
} from "lucide-react";
import { useHistory } from "@/hooks/useHistory";
import { TASK_TYPES } from "@/lib/utils/constants";
import { truncatePrompt, scoreToColor } from "@/lib/utils/format";
import { cn } from "@/lib/utils";
import type { HistoryEntry } from "@/lib/storage/types";

function FlaskIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
      strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M9 3h6M9 3v6l-4 9a1 1 0 001 1h10a1 1 0 001-1l-4-9V3" />
      <path d="M7.5 15h9" />
    </svg>
  );
}

const DAY_MS = 86_400_000;

function groupEntries(entries: HistoryEntry[]) {
  const now = Date.now();
  return {
    today: entries.filter((e) => now - e.savedAt < DAY_MS),
    yesterday: entries.filter((e) => now - e.savedAt >= DAY_MS && now - e.savedAt < 2 * DAY_MS),
    earlier: entries.filter((e) => now - e.savedAt >= 2 * DAY_MS),
  };
}

function HistoryItem({ entry, onRestore, onDelete }: {
  entry: HistoryEntry;
  onRestore: (e: HistoryEntry) => void;
  onDelete: (id: string) => void;
}) {
  const winner = entry.result.variants.find((v) => v.style === entry.result.bestExplanation.winner);
  const score = winner?.scores.overall ?? 0;
  const color = scoreToColor(score);
  const taskCfg = TASK_TYPES[entry.result.taskType];
  const scoreClass = color === "green" ? "text-emerald-500" : color === "yellow" ? "text-amber-500" : "text-red-500";

  return (
    <button onClick={() => onRestore(entry)} className="w-full text-left px-2 py-2 rounded-lg hover:bg-accent/50 transition-colors">
      <div className="flex items-start justify-between gap-1">
        <p className="text-xs text-foreground/80 leading-snug line-clamp-2 flex-1">
          {truncatePrompt(entry.result.originalPrompt, 60)}
        </p>
        <span className={cn("text-[10px] font-mono font-bold shrink-0 mt-0.5", scoreClass)}>{score}</span>
      </div>
      <p className="text-[10px] text-muted-foreground mt-1">{taskCfg.emoji} {taskCfg.label}</p>
    </button>
  );
}

function HistoryGroup({ label, entries, onRestore, onDelete }: {
  label: string; entries: HistoryEntry[];
  onRestore: (e: HistoryEntry) => void; onDelete: (id: string) => void;
}) {
  if (entries.length === 0) return null;
  return (
    <div className="mb-3">
      <p className="px-2 mb-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/60">{label}</p>
      {entries.map((e) => <HistoryItem key={e.id} entry={e} onRestore={onRestore} onDelete={onDelete} />)}
    </div>
  );
}

/** Sidebar content — shared between desktop and mobile drawer */
function SidebarContent({ onNewSession, onRestoreEntry, onClose, closeIcon }: {
  onNewSession: () => void;
  onRestoreEntry: (e: HistoryEntry) => void;
  onClose: () => void;
  closeIcon: "panel" | "x";
}) {
  const [search, setSearch] = useState("");
  const { entries, removeEntry } = useHistory();
  const filtered = search
    ? entries.filter((e) => e.result.originalPrompt.toLowerCase().includes(search.toLowerCase()))
    : entries;
  const { today, yesterday, earlier } = groupEntries(filtered);

  return (
    <>
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-3 border-b border-border/40 shrink-0">
        <Link href="/" className="flex items-center gap-2 min-w-0">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary">
            <FlaskIcon className="h-3.5 w-3.5 text-primary-foreground" />
          </div>
          <span className="text-sm font-bold truncate">PromptLab</span>
          <span className="text-[10px] bg-muted text-muted-foreground rounded px-1.5 py-0.5 font-medium">AI</span>
        </Link>
        <button onClick={onClose}
          className="shrink-0 flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors">
          {closeIcon === "panel" ? <PanelLeftCloseIcon className="h-4 w-4" /> : <XIcon className="h-4 w-4" />}
        </button>
      </div>

      {/* New session */}
      <div className="px-3 pt-3 pb-2 shrink-0">
        <button onClick={onNewSession}
          className="flex w-full items-center gap-2 rounded-lg border border-border/50 bg-card/40 px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:border-primary/30 hover:bg-card transition-all">
          <PlusIcon className="h-3.5 w-3.5" />New session
        </button>
      </div>

      {/* Search */}
      <div className="px-3 pb-2 shrink-0">
        <div className="relative">
          <SearchIcon className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search history…"
            className="w-full rounded-lg border border-border/40 bg-background/50 pl-8 pr-3 py-1.5 text-xs placeholder:text-muted-foreground focus:border-primary/40 focus:outline-none focus:ring-1 focus:ring-primary/20" />
        </div>
      </div>

      {/* History */}
      <div className="flex-1 overflow-y-auto px-1">
        {entries.length === 0 ? (
          <p className="text-xs text-muted-foreground text-center py-8 px-4">
            No sessions yet. Optimize a prompt to see your history here.
          </p>
        ) : filtered.length === 0 ? (
          <p className="text-xs text-muted-foreground text-center py-6 px-4">No results for &ldquo;{search}&rdquo;</p>
        ) : (
          <>
            <HistoryGroup label="Today" entries={today} onRestore={onRestoreEntry} onDelete={removeEntry} />
            <HistoryGroup label="Yesterday" entries={yesterday} onRestore={onRestoreEntry} onDelete={removeEntry} />
            <HistoryGroup label="Earlier" entries={earlier} onRestore={onRestoreEntry} onDelete={removeEntry} />
          </>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-border/40 px-3 py-3 shrink-0">
        <Link href="/about" className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors">
          <InfoIcon className="h-3.5 w-3.5" />About & Architecture
        </Link>
      </div>
    </>
  );
}

interface OptimizerSidebarProps {
  onNewSession: () => void;
  onRestoreEntry: (entry: HistoryEntry) => void;
  mobileOpen?: boolean;
  onMobileClose?: () => void;
}

export function OptimizerSidebar({ onNewSession, onRestoreEntry, mobileOpen = false, onMobileClose }: OptimizerSidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      {/* ── Mobile drawer ───────────────────────────────── */}
      {mobileOpen && (
        <>
          <div className="fixed inset-0 z-40 bg-black/60 md:hidden" onClick={onMobileClose} />
          <div className="fixed inset-y-0 left-0 z-50 flex flex-col w-72 bg-sidebar md:hidden animate-slide-in">
            <SidebarContent
              onNewSession={() => { onNewSession(); onMobileClose?.(); }}
              onRestoreEntry={(e) => { onRestoreEntry(e); onMobileClose?.(); }}
              onClose={() => onMobileClose?.()}
              closeIcon="x"
            />
          </div>
        </>
      )}

      {/* ── Desktop: collapsed icon rail ─────────────────── */}
      {collapsed && (
        <div className="hidden md:flex flex-col items-center gap-3 w-12 shrink-0 border-r border-border/40 bg-sidebar py-4 px-2">
          <button onClick={() => setCollapsed(false)} title="Expand sidebar"
            className="flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors">
            <PanelLeftOpenIcon className="h-4 w-4" />
          </button>
          <button onClick={onNewSession} title="New session"
            className="flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-accent transition-colors">
            <PlusIcon className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* ── Desktop: full sidebar ────────────────────────── */}
      {!collapsed && (
        <div className="hidden md:flex flex-col w-64 shrink-0 border-r border-border/40 bg-sidebar">
          <SidebarContent
            onNewSession={onNewSession}
            onRestoreEntry={onRestoreEntry}
            onClose={() => setCollapsed(true)}
            closeIcon="panel"
          />
        </div>
      )}
    </>
  );
}
