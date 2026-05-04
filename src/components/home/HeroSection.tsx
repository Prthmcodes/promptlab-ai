"use client";

import Link from "next/link";
import Image from "next/image";
import { SparklesIcon, ChevronRightIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Spotlight } from "@/components/ui/spotlight";
import { SplineScene } from "@/components/ui/spline-scene";
import { ThinkingBubble } from "@/components/optimizer/ThinkingBubble";
import { cn } from "@/lib/utils";

const STARTER_PROMPTS = [
  {
    label: "Debug my TypeScript",
    sub: "Get help fixing a specific bug or issue",
    href: "/optimizer?prompt=Help+me+debug+a+TypeScript+error&task=coding",
  },
  {
    label: "Write a product email",
    sub: "Craft a professional business email",
    href: "/optimizer?prompt=Write+a+professional+product+launch+email&task=business",
  },
  {
    label: "Explain a concept",
    sub: "Break down any topic clearly",
    href: "/optimizer?prompt=Explain+this+concept+simply&task=study",
  },
  {
    label: "Generate image prompt",
    sub: "Create detailed prompts for AI art tools",
    href: "/optimizer?prompt=Create+a+detailed+Midjourney+prompt&task=image-generation",
  },
];

const AI_ICONS = [
  { name: "Claude",   glow: "#d4674a", bg: "#c96442", speed: 13, delay: 0,    reverse: false },
  { name: "Gemini",   glow: "#7c8ff5", bg: "#1a1aff", speed: 16, delay: 0.4,  reverse: true  },
  { name: "Openclaw", glow: "#e05252", bg: "#c0392b", speed: 14, delay: 1.6,  reverse: false },
  { name: "Chatgpt",  glow: "#19c37d", bg: "#0d0d0d", speed: 11, delay: 0.75, reverse: true  },
];

const ORBIT_R = 80;

function OrbitingIcons() {
  return (
    <div
      style={{
        position: "absolute",
        top: "16%",
        left: "60%",
        transform: "translateX(-50%)",
        width: 0,
        height: 0,
        zIndex: 8,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: ORBIT_R * 2 + 2,
          height: ORBIT_R * 2 + 2,
          borderRadius: "50%",
          border: "1px dashed rgba(255,255,255,0.08)",
          top: -(ORBIT_R + 1),
          left: -(ORBIT_R + 1),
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

export function HeroSection() {
  return (
    <section className="py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Dark hero card */}
        <div
          className="relative overflow-hidden rounded-2xl border border-white/[0.06] flex flex-col md:flex-row"
          style={{ background: "#04040a", minHeight: 420 }}
        >
          <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />

          {/* Left — copy (below robot on mobile, left on desktop) */}
          <div
            className="relative z-10 flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-10 md:flex-[0_0_44%] order-2 md:order-1"
          >
            {/* Badge */}
            <div
              className="self-start mb-6"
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
                textTransform: "uppercase",
              }}
            >
              <SparklesIcon size={11} color="#7c6ff7" />
              AI Prompt Optimizer
            </div>

            <h1
              style={{
                fontSize: "clamp(2rem, 3vw, 2.8rem)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                lineHeight: 1.08,
                color: "#f2f2f4",
                marginBottom: 16,
              }}
            >
              Turn weak prompts into{" "}
              <span style={{ color: "#7c6ff7" }}>AI-ready results</span>
            </h1>

            <p
              style={{
                fontSize: 14,
                color: "#c4c4cc",
                lineHeight: 1.7,
                marginBottom: 32,
                maxWidth: 340,
              }}
            >
              Paste any prompt. Detect weaknesses. Get 3 optimized variants scored
              across clarity, context, specificity, and output control.
            </p>

            {/* Starter suggestions */}
            <div style={{ display: "flex", flexDirection: "column", gap: 7, marginBottom: 32 }}>
              {STARTER_PROMPTS.map((sp) => (
                <Link
                  key={sp.label}
                  href={sp.href}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "9px 14px",
                    borderRadius: 9,
                    border: "1px solid rgba(255,255,255,0.08)",
                    background: "rgba(255,255,255,0.03)",
                    textDecoration: "none",
                    transition: "background 0.12s, border-color 0.12s",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.07)";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.14)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.03)";
                    (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
                  }}
                >
                  <ChevronRightIcon size={12} color="rgba(255,255,255,0.28)" style={{ flexShrink: 0 }} />
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: "#ececec" }}>{sp.label}</div>
                    <div style={{ fontSize: 11, color: "#8888a0" }}>{sp.sub}</div>
                  </div>
                </Link>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3">
              <Link href="/optimizer" className={cn(buttonVariants({ size: "lg" }), "gap-2")}>
                <SparklesIcon className="h-4 w-4" />
                Try the Optimizer
              </Link>
              <Link href="/about" className={cn(buttonVariants({ variant: "outline", size: "lg" }))}>
                How it works
              </Link>
            </div>
          </div>

          {/* Right — 3D scene (top on mobile, right on desktop) */}
          <div className="relative h-60 sm:h-72 md:h-auto md:flex-1 order-1 md:order-2" style={{ minHeight: 0 }}>
            {/* Left-edge blend — desktop only */}
            <div
              className="hidden md:block absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
              style={{ background: "linear-gradient(to right, #04040a, transparent)" }}
            />

            {/* ThinkingBubble at top center */}
            <div className="absolute top-3 left-0 right-0 flex justify-center z-20">
              <ThinkingBubble active={true} pill />
            </div>

            <OrbitingIcons />

            <SplineScene
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
