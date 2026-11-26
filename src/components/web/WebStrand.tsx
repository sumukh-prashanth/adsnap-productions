"use client";

import { useId } from "react";
import { cn } from "@/lib/utils/cn";

export type WebStrandPosition =
  | "top-right"
  | "top-left"
  | "bottom-right"
  | "bottom-left"
  | "horizontal-bridge";

export interface WebStrandProps {
  position?: WebStrandPosition;
  theme?: "light" | "dark";
  intensity?: "subtle" | "medium";
  className?: string;
}

/**
 * Fine, realistic orange silk web strand geometry.
 * Strictly #F47736 hairline catenary curves. No spiders, no Halloween motifs.
 */
export function WebStrand({
  position = "top-right",
  theme = "light",
  intensity = "subtle",
  className,
}: WebStrandProps) {
  const maskId = useId();

  const baseOpacity =
    theme === "dark"
      ? intensity === "medium"
        ? 0.28
        : 0.18
      : intensity === "medium"
        ? 0.22
        : 0.14;

  if (position === "horizontal-bridge") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 120"
        fill="none"
        preserveAspectRatio="none"
        className={cn("pointer-events-none select-none w-full h-16", className)}
      >
        <defs>
          <linearGradient id={maskId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F47736" stopOpacity="0" />
            <stop offset="20%" stopColor="#F47736" stopOpacity={baseOpacity} />
            <stop offset="50%" stopColor="#F47736" stopOpacity={baseOpacity * 1.25} />
            <stop offset="80%" stopColor="#F47736" stopOpacity={baseOpacity} />
            <stop offset="100%" stopColor="#F47736" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M 0 24 Q 600 96 1200 24"
          stroke={`url(#${maskId})`}
          strokeWidth="0.9"
        />
        <path
          d="M 80 12 Q 600 72 1120 12"
          stroke={`url(#${maskId})`}
          strokeWidth="0.6"
          strokeOpacity="0.7"
        />
        <path
          d="M 220 34 Q 600 108 980 34"
          stroke={`url(#${maskId})`}
          strokeWidth="0.55"
          strokeOpacity="0.55"
        />
      </svg>
    );
  }

  const transformMap: Record<Exclude<WebStrandPosition, "horizontal-bridge">, string> = {
    "top-right": "",
    "top-left": "scale(-1, 1)",
    "bottom-right": "scale(1, -1)",
    "bottom-left": "scale(-1, -1)",
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 420"
      fill="none"
      className={cn("pointer-events-none select-none", className)}
      style={{ transform: transformMap[position] || undefined }}
    >
      <defs>
        <radialGradient id={maskId} cx="100%" cy="0%" r="100%">
          <stop offset="0%" stopColor="#F47736" stopOpacity={baseOpacity * 1.3} />
          <stop offset="65%" stopColor="#F47736" stopOpacity={baseOpacity * 0.75} />
          <stop offset="100%" stopColor="#F47736" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Primary radial anchor silk lines */}
      <g stroke={`url(#${maskId})`} strokeLinecap="round">
        <line x1="420" y1="0" x2="40" y2="28" strokeWidth="0.95" />
        <line x1="420" y1="0" x2="72" y2="112" strokeWidth="0.85" />
        <line x1="420" y1="0" x2="128" y2="205" strokeWidth="0.8" />
        <line x1="420" y1="0" x2="215" y2="295" strokeWidth="0.85" />
        <line x1="420" y1="0" x2="312" y2="365" strokeWidth="0.85" />
        <line x1="420" y1="0" x2="395" y2="410" strokeWidth="0.9" />

        {/* Catenary spiral tension arcs */}
        <path
          d="M 328 7 Q 332 32 343 52 Q 358 76 382 88 Q 399 95 415 98"
          strokeWidth="0.7"
        />
        <path
          d="M 248 13 Q 256 64 278 102 Q 305 142 346 164 Q 379 180 410 186"
          strokeWidth="0.75"
        />
        <path
          d="M 164 19 Q 178 92 214 148 Q 254 206 312 240 Q 361 268 405 276"
          strokeWidth="0.75"
        />
        <path
          d="M 88 25 Q 112 118 162 192 Q 218 268 292 316 Q 350 352 400 362"
          strokeWidth="0.65"
        />
      </g>
    </svg>
  );
}
