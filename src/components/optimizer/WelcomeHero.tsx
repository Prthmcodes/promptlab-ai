"use client";

import { useEffect } from "react";
import Image from "next/image";
import { SparklesIcon, ChevronRightIcon } from "lucide-react";
import { ThinkingBubble } from "./ThinkingBubble";
import { Spotlight } from "@/components/ui/spotlight";
import type { TaskType } from "@/lib/ai/types";

const STARTER_PROMPTS: {
  label: string;
  sub: string;
  prompt: string;
  taskType: TaskType;
}[] = [
  {
    label: "Debug my code",
    sub: "Get help fixing a specific bug or issue",
    prompt:
      "Help me debug a TypeScript error in my React component. The component isn't re-rendering when state changes.",
    taskType: "coding",
  },
  {
    label: "Write an email",
    sub: "Craft a professional business email",
    prompt:
      "Write a professional follow-up email after a sales discovery call. The prospect was interested but hesitant about pricing.",
    taskType: "business",
  },
  {
    label: "Explain a concept",
    sub: "Break down any topic clearly",
    prompt:
      "Explain neural networks to a software developer with no machine learning background, using code analogies.",
    taskType: "study",
  },
  {
    label: "Generate image prompt",
    sub: "Create detailed prompts for AI art tools",
    prompt:
      "Create a detailed Midjourney prompt for a futuristic cyberpunk cityscape at sunset with neon reflections.",
    taskType: "image-generation",
  },
];

const AI_ICONS: {
  name: string;
  glow: string;
  bg: string;
  speed: number;
  delay: number;
  reverse: boolean;
}[] = [
  { name: "Claude",   glow: "#d4674a", bg: "#c96442", speed: 13, delay: 0,    reverse: false },
  { name: "Gemini",   glow: "#7c8ff5", bg: "#1a1aff", speed: 16, delay: 0.4,  reverse: true  },
  { name: "Openclaw", glow: "#e05252", bg: "#c0392b", speed: 14, delay: 1.6,  reverse: false },
  { name: "Chatgpt",  glow: "#19c37d", bg: "#0d0d0d", speed: 11, delay: 0.75, reverse: true  },
];

const ORBIT_R = 78;

const STATS = [
  { value: "4", label: "Pipeline stages" },
  { value: "3", label: "Optimized variants" },
  { value: "4", label: "Score dimensions" },
];

function OrbitingIcons() {
  return (
    <div
      style={{
        position: "absolute",
        top: "18%",
        left: "60%",
        transform: "translateX(-50%)",
        width: 0,
        height: 0,
        zIndex: 8,
        pointerEvents: "none",
      }}
    >
      {/* Dashed orbit ring */}
      <div
        style={{
          position: "absolute",
          width: ORBIT_R * 2 + 2,
          height: ORBIT_R * 2 + 2,
          borderRadius: "50%",
          border: "1px dashed rgba(255,255,255,0.08)",
          top: -(ORBIT_R + 1),
          left: -(ORBIT_R + 1),
          boxShadow: "inset 0 0 40px rgba(124,111,247,0.04)",
        }}
      />

      {AI_ICONS.map((ic, i) => (
        <div
          key={ic.name}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 0,
            height: 0,
            animation: `${ic.reverse ? "orbitReverse" : "orbit"} ${ic.speed}s linear infinite`,
            animationDelay: `${-ic.delay * ic.speed}s`,
            ["--orbit-r" as string]: `${ORBIT_R}px`,
          }}
        >
          <div style={{ position: "absolute", transform: "translate(-50%, -50%)" }}>
            {/* Glow halo */}
            <div
              style={{
                position: "absolute",
                inset: -8,
                borderRadius: "50%",
                background: `radial-gradient(circle, ${ic.glow}55 0%, transparent 70%)`,
                animation: "iconGlow 2.5s ease-in-out infinite",
                animationDelay: `${i * 0.7}s`,
                ["--glow-color" as string]: ic.glow,
              }}
            />
            {/* Icon circle */}
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                background: ic.bg,
                boxShadow: `0 0 0 2px ${ic.glow}66, 0 0 18px ${ic.glow}88, 0 0 36px ${ic.glow}44`,
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                animation: "iconPop 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards",
                animationDelay: `${0.3 + i * 0.12}s`,
                opacity: 0,
                flexShrink: 0,
              }}
            >
              <Image
                src={`/ai-icons/${ic.name.toLowerCase()}.png`}
                alt={ic.name}
                width={26}
                height={26}
                style={{ objectFit: "contain" }}
              />
            </div>
            {/* Label */}
            <div
              style={{
                position: "absolute",
                top: "108%",
                left: "50%",
                transform: "translateX(-50%)",
                fontSize: 8.5,
                fontWeight: 600,
                color: "rgba(255,255,255,0.4)",
                letterSpacing: "0.05em",
                whiteSpace: "nowrap",
                marginTop: 3,
              }}
            >
              {ic.name}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function SplineRobot() {
  useEffect(() => {
    if (document.querySelector('script[data-spline-viewer]')) return;
    const script = document.createElement("script");
    script.type = "module";
    script.src =
      "https://unpkg.com/@splinetool/viewer@1.9.48/build/spline-viewer.js";
    script.setAttribute("data-spline-viewer", "true");
    document.head.appendChild(script);
  }, []);

  return (
    <spline-viewer
      url="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
      loading-anim-type="none"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    />
  );
}

interface WelcomeHeroProps {
  onStarterPrompt: (prompt: string, taskType: TaskType) => void;
}

export function WelcomeHero({ onStarterPrompt }: WelcomeHeroProps) {
  return (
    <div
      className="flex flex-col gap-2.5 p-3 sm:p-5"
      style={{ paddingBottom: "max(24px, env(safe-area-inset-bottom, 24px))" }}
    >
      {/* ── Hero card ─────────────────────────────── */}
      <div
        className="relative flex flex-col md:flex-row overflow-hidden"
        style={{
          borderRadius: 18,
          border: "1px solid rgba(255,255,255,0.06)",
          background: "#04040a",
          minHeight: 300,
        }}
      >
        <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />

        {/* Left — copy (below robot on mobile, left on desktop) */}
        <div
          className="relative z-10 flex flex-col justify-center px-5 py-6 sm:px-9 sm:py-10 md:flex-[0_0_44%] order-2 md:order-1"
        >
          {/* Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "4px 10px",
              borderRadius: 9999,
              background: "rgba(124,111,247,0.12)",
              border: "1px solid rgba(124,111,247,0.2)",
              fontSize: 11,
              fontWeight: 600,
              color: "#7c6ff7",
              letterSpacing: "0.04em",
              textTransform: "uppercase" as const,
              marginBottom: 20,
              alignSelf: "flex-start",
            }}
          >
            <SparklesIcon size={11} color="#7c6ff7" />
            AI Prompt Optimizer
          </div>

          {/* Headline */}
          <h1
            style={{
              fontSize: "clamp(1.7rem, 2.4vw, 2.4rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              color: "#f2f2f4",
              marginBottom: 14,
            }}
          >
            Turn weak prompts into{" "}
            <span style={{ color: "#7c6ff7" }}>AI-ready results</span>
          </h1>

          {/* Description */}
          <p
            style={{
              fontSize: 13,
              color: "#c4c4cc",
              lineHeight: 1.7,
              marginBottom: 28,
              maxWidth: 310,
            }}
          >
            Paste any prompt. Detect weaknesses. Get 3 optimized variants
            scored across clarity, context, specificity, and output control.
          </p>

          {/* Starter cards */}
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {STARTER_PROMPTS.map((sp) => (
              <button
                key={sp.label}
                onClick={() => onStarterPrompt(sp.prompt, sp.taskType)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "9px 14px",
                  borderRadius: 9,
                  border: "1px solid rgba(255,255,255,0.08)",
                  background: "rgba(255,255,255,0.03)",
                  cursor: "pointer",
                  textAlign: "left" as const,
                  transition: "background 0.12s, border-color 0.12s",
                  width: "100%",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.07)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                }}
              >
                <ChevronRightIcon size={12} color="rgba(255,255,255,0.28)" style={{ flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#ececec" }}>
                    {sp.label}
                  </div>
                  <div style={{ fontSize: 11, color: "#8888a0" }}>{sp.sub}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right — 3D scene (top on mobile, right on desktop) */}
        <div className="relative h-44 sm:h-56 md:h-auto md:flex-1 order-1 md:order-2" style={{ minHeight: 0 }}>
          {/* ThinkingBubble at top center */}
          <div
            style={{
              position: "absolute",
              top: 14,
              left: 0,
              right: 0,
              zIndex: 10,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <ThinkingBubble active={true} pill />
          </div>

          {/* Orbiting icons */}
          <OrbitingIcons />

          {/* Left-edge fade — desktop only */}
          <div
            className="hidden md:block"
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
              width: 80,
              zIndex: 3,
              background: "linear-gradient(to right, #04040a, transparent)",
              pointerEvents: "none",
            }}
          />

          <SplineRobot />
        </div>
      </div>

      {/* ── Stats strip ───────────────────────────── */}
      <div className="grid grid-cols-3 gap-1.5 sm:gap-2 shrink-0">
        {STATS.map((s) => (
          <div
            key={s.label}
            className="flex items-center gap-2 sm:gap-3 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl"
            style={{
              background: "#1a1a1d",
              border: "1px solid rgba(255,255,255,0.05)",
            }}
          >
            <span
              className="text-xl sm:text-2xl font-bold tabular-nums shrink-0"
              style={{ letterSpacing: "-0.04em", color: "#ececec", fontFamily: "var(--font-geist-mono), monospace", lineHeight: 1 }}
            >
              {s.value}
            </span>
            <span className="text-[10px] sm:text-[11px] leading-tight" style={{ color: "#707078" }}>
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
