"use client";

import { useEffect } from "react";
import { cn } from "@/lib/utils";

interface SplineSceneProps {
  scene: string;
  className?: string;
}

export function SplineScene({ scene, className }: SplineSceneProps) {
  useEffect(() => {
    if (document.querySelector('script[data-spline-viewer]')) return;
    const script = document.createElement("script");
    script.type = "module";
    script.src = "https://unpkg.com/@splinetool/viewer@1.9.48/build/spline-viewer.js";
    script.setAttribute("data-spline-viewer", "true");
    document.head.appendChild(script);
  }, []);

  return (
    <spline-viewer
      url={scene}
      loading-anim-type="none"
      className={cn("block", className)}
    />
  );
}
