"use client";

import { cn } from "@/lib/utils";

interface GlowOrbProps {
  size?: number;
  color?: "violet" | "indigo" | "purple";
  className?: string;
  animationClass?: string;
}

const colorMap = {
  violet: "bg-brand-500",
  indigo: "bg-indigo-500",
  purple: "bg-purple-600",
};

export default function GlowOrb({
  size = 400,
  color = "violet",
  className,
  animationClass = "animate-orb-drift-1",
}: GlowOrbProps) {
  return (
    <div
      className={cn(
        "absolute rounded-full pointer-events-none",
        colorMap[color],
        animationClass,
        className
      )}
      style={{
        width: size,
        height: size,
        filter: `blur(${size * 0.3}px)`,
        opacity: 0.15,
      }}
    />
  );
}
