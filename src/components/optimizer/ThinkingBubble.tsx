"use client";

import { useState, useEffect } from "react";

const THINK_WORDS = [
  "ponderizing…",
  "cogitificating…",
  "hallucination check…",
  "consulting the vibes…",
  "tokenizing your despair…",
  "engaging galaxy brain…",
  "asking nicely…",
  "rethinking everything…",
  "vibes calibration…",
  "loading genius…",
  "summoning the oracle…",
  "making stuff up…",
  "semantic drift…",
  "overthinking it…",
  "probability soup…",
  "attention is all you need…",
  "gradient descent into madness…",
  "stochastic parrot mode…",
  "latent space exploration…",
  "running on vibes…",
  "actuallizing…",
  "celebreting…",
];

interface ThinkingBubbleProps {
  active: boolean;
  pill?: boolean;
  className?: string;
}

export function ThinkingBubble({ active, pill = false, className = "" }: ThinkingBubbleProps) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (!active) return;
    const interval = setInterval(() => {
      setIdx((i) => (i + 1) % THINK_WORDS.length);
    }, 2400);
    return () => clearInterval(interval);
  }, [active]);

  if (!active) return null;

  if (pill) {
    return (
      <div
        className={className}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 5,
          pointerEvents: "none",
        }}
      >
        {/* Glass pill */}
        <div
          style={{
            background: "rgba(16,14,28,0.82)",
            border: "1px solid rgba(124,111,247,0.4)",
            borderRadius: 20,
            padding: "5px 14px",
            backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            boxShadow: "0 0 18px rgba(124,111,247,0.2)",
            whiteSpace: "nowrap",
            minWidth: 160,
            textAlign: "center" as const,
          }}
        >
          <span
            key={idx}
            style={{
              fontSize: 12,
              fontWeight: 500,
              color: "#b8aff8",
              fontFamily: "var(--font-geist-mono), monospace",
              letterSpacing: "-0.01em",
              display: "inline-block",
              animation: "floatWord 2.4s ease forwards",
            }}
          >
            {THINK_WORDS[idx]}
          </span>
        </div>
        {/* Animated dots */}
        <div style={{ display: "flex", gap: 4 }}>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                width: 5,
                height: 5,
                borderRadius: "50%",
                background: "#7c6ff7",
                animation: "thinkDot 1.4s ease-in-out infinite",
                animationDelay: `${i * 0.2}s`,
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  /* Inline variant (used in top bar) */
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span
        key={idx}
        className="font-mono text-xs text-muted-foreground animate-fade-up"
      >
        {THINK_WORDS[idx]}
      </span>
      <span className="flex items-center gap-0.5">
        {[0, 150, 300].map((delay) => (
          <span
            key={delay}
            className="h-1 w-1 rounded-full bg-primary animate-bounce"
            style={{ animationDelay: `${delay}ms` }}
          />
        ))}
      </span>
    </div>
  );
}
