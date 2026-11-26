"use client";

import { useState } from "react";
import { Code2, Layers, PenTool, Search, TrendingUp } from "lucide-react";
import { PROCESS_STEPS, type ProcessIconName } from "@/data/process";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils/cn";

const ICON_MAP: Record<ProcessIconName, typeof Search> = {
  Search,
  Layers,
  PenTool,
  Code2,
  TrendingUp,
};

/**
 * Node center positions in percentage around a 50% center at radius ~36.5%
 * starting at top (-90°) and progressing clockwise every 72°.
 */
const STAGE_ANGLES_DEG = [-90, -18, 54, 126, 198] as const;

/**
 * Large 5-stage continuously rotating clockwise circular workflow.
 * - Outer ring, directional arrows, and 5 stage nodes rotate clockwise infinitely (40s linear).
 * - Inner content of each stage counter-rotates at the exact same speed so text stays upright & readable.
 * - Central laptop/code icon remains stationary in the middle.
 */
export function ProcessCircle() {
  const reducedMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  // Curved directional arrow arcs between the 5 stages on a 600x600 viewBox (radius 220)
  const arrowAngles = [-54, 18, 90, 162, 234] as const;

  return (
    <div className="relative mx-auto w-full max-w-[660px] lg:max-w-[700px]">
      {/* Warm radial orange ambient spotlight behind the circle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[8%] rounded-full blur-[90px] opacity-55"
        style={{
          background:
            "radial-gradient(circle, rgba(244,119,54,0.42) 0%, rgba(244,119,54,0.12) 55%, transparent 78%)",
        }}
      />

      {/* Square Circular Stage Container */}
      <div className="relative aspect-square w-full">
        {/* CONTINUOUSLY ROTATING CLOCKWISE LAYER (Ring + Directional Arrows + 5 Stage Nodes) */}
        <div
          className={cn(
            "absolute inset-0 will-change-transform",
            !reducedMotion && "animate-[process-orbit-cw_40s_linear_infinite]"
          )}
        >
          {/* SVG Outer Glowing Ring & 5 Clockwise Directional Arrows */}
          <svg
            viewBox="0 0 600 600"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              <filter id="orangeGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Subtle outer orbital track */}
            <circle
              cx="300"
              cy="300"
              r="220"
              stroke="#F47736"
              strokeOpacity="0.38"
              strokeWidth="2.5"
              filter="url(#orangeGlow)"
            />

            {/* Five glowing clockwise directional chevrons placed midway between nodes */}
            {arrowAngles.map((deg) => (
              <g
                key={deg}
                transform={`rotate(${deg + 90} 300 300)`}
                filter="url(#orangeGlow)"
              >
                <path
                  d="M 294 72 L 306 80 L 294 88"
                  stroke="#FFB27D"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            ))}
          </svg>

          {/* 5 Equally Distributed Stage Nodes */}
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = ICON_MAP[step.iconName];
            const angleRad = (STAGE_ANGLES_DEG[idx] * Math.PI) / 180;
            const radiusPct = 36.6;
            const leftPct = 50 + radiusPct * Math.cos(angleRad);
            const topPct = 50 + radiusPct * Math.sin(angleRad);
            const isSelected = selectedIndex === idx;

            return (
              <div
                key={step.id}
                style={{
                  left: `${leftPct}%`,
                  top: `${topPct}%`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
              >
                {/* Counter-rotating wrapper keeps stage content upright & readable */}
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  aria-pressed={isSelected}
                  aria-label={`Stage ${step.number}: ${step.title}. ${step.description}`}
                  className={cn(
                    "group relative flex flex-col items-center justify-center rounded-full text-center cursor-pointer",
                    "h-[126px] w-[126px] sm:h-[168px] sm:w-[168px] md:h-[186px] md:w-[186px] lg:h-[192px] lg:w-[192px]",
                    "p-2.5 sm:p-4 border transition-[border-color,box-shadow,background-color] duration-300",
                    "focus-visible:outline-2 focus-visible:outline-[#F47736] focus-visible:outline-offset-2",
                    !reducedMotion &&
                      "animate-[process-orbit-ccw_40s_linear_infinite]",
                    isSelected
                      ? "border-[#FF9D5C] bg-[#1D0F07]/95 shadow-[0_0_38px_rgba(244,119,54,0.65),inset_0_0_24px_rgba(244,119,54,0.22)]"
                      : "border-[#F47736]/80 bg-[#120B07]/92 shadow-[0_0_24px_rgba(244,119,54,0.32)] hover:border-[#FFB27D]"
                  )}
                >
                  {/* Stage Number Pill */}
                  <span className="inline-flex items-center justify-center rounded-full bg-[#F47736] px-2 py-0.5 font-mono text-[9px] sm:text-[10px] font-semibold text-[#111111]">
                    {step.number}
                  </span>

                  {/* Orange Stage Icon */}
                  <Icon
                    className="mt-1 sm:mt-1.5 h-4 w-4 sm:h-6 sm:w-6 text-[#F47736] drop-shadow-[0_0_8px_rgba(244,119,54,0.75)]"
                    aria-hidden="true"
                  />

                  {/* Stage Heading */}
                  <h3 className="mt-1 text-[11px] sm:text-sm md:text-[15px] font-semibold leading-tight text-white">
                    {step.title}
                  </h3>

                  {/* Short Description (visible on sm+ inside circle; shown below on xs) */}
                  <p className="hidden sm:block mt-1 text-[10px] md:text-[11px] leading-snug text-white/75 line-clamp-3">
                    {step.description}
                  </p>
                </button>
              </div>
            );
          })}
        </div>

        {/* STATIONARY CENTRAL LAPTOP / CODE ICON */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex h-[112px] w-[112px] sm:h-[156px] sm:w-[156px] md:h-[172px] md:w-[172px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#F47736]/30 bg-gradient-to-b from-[#1D120B]/90 to-[#0B0806]/95 shadow-[0_0_48px_rgba(244,119,54,0.28)]"
        >
          {/* Glowing Laptop Screen with </> */}
          <div className="relative flex flex-col items-center">
            <div className="flex h-12 w-18 sm:h-16 sm:w-24 items-center justify-center rounded-t-lg border-2 border-[#FF9B54] bg-[#241207]/90 shadow-[0_0_24px_rgba(244,119,54,0.6)]">
              <span className="font-mono text-sm sm:text-lg font-semibold text-[#FFB27D]">
                {"</>"}
              </span>
            </div>
            {/* Laptop Base */}
            <div className="h-1.5 w-22 sm:w-28 rounded-b-md bg-gradient-to-r from-[#F47736] via-[#FFD2B3] to-[#F47736] shadow-[0_4px_16px_rgba(244,119,54,0.7)]" />
            {/* Pedestal Reflection */}
            <div
              className="mt-2 h-2 w-20 sm:w-24 rounded-full blur-sm opacity-75"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(244,119,54,0.7) 0%, transparent 75%)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Mobile-only Active Stage Description Readout (< sm) */}
      <div className="mt-4 rounded-xl border border-[#F47736]/40 bg-[#120B07]/90 p-4 text-center sm:hidden">
        <span className="font-mono text-xs text-[#F47736]">
          {PROCESS_STEPS[selectedIndex]?.number} —{" "}
          {PROCESS_STEPS[selectedIndex]?.title}
        </span>
        <p className="mt-1 body-6 text-white/80">
          {PROCESS_STEPS[selectedIndex]?.description}
        </p>
      </div>
    </div>
  );
}
