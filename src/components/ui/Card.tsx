import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export type CardSurface = "white" | "warm" | "grey" | "dark";

interface CardProps {
  children: ReactNode;
  surface?: CardSurface;
  interactive?: boolean;
  className?: string;
}

const SURFACE_CLASSES: Record<CardSurface, string> = {
  white: "bg-[#FFFFFF] text-[#111111] border border-black/10",
  warm: "bg-[#FAF9F6] text-[#111111] border border-black/10",
  grey: "bg-[#F1F1EF] text-[#111111] border border-black/10",
  dark: "bg-[#181818] text-white border border-white/15",
};

/**
 * Reusable flat-surface card (SKILL.md B4).
 * Full all-around border, never single-sided, never background gradients.
 */
export function Card({
  children,
  surface = "white",
  interactive = false,
  className,
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl p-6",
        SURFACE_CLASSES[surface],
        interactive &&
          "transition-[transform,border-color,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-[#F47736]/60",
        className
      )}
    >
      {children}
    </div>
  );
}
