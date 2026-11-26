import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";
import { WebBackdrop, type WebStrandPosition } from "@/components/web";
import type { SurfaceTheme } from "@/types";

interface SectionProps {
  id?: string;
  children: ReactNode;
  surface?: SurfaceTheme;
  className?: string;
  containerClassName?: string;
  webPositions?: Exclude<WebStrandPosition, "horizontal-bridge">[];
  webIntensity?: "subtle" | "medium";
}

const SURFACE_STYLES: Record<SurfaceTheme, string> = {
  light: "bg-[#FFFFFF] text-[#111111]",
  warm: "bg-[#FAF9F6] text-[#111111]",
  grey: "bg-[#F1F1EF] text-[#111111]",
  dark: "bg-[#111111] text-white",
};

/**
 * Semantic section wrapper enforcing ADSNAP spacing (64px/96px),
 * flat surface hierarchy, and optional orange web texture.
 */
export function Section({
  id,
  children,
  surface = "warm",
  className,
  containerClassName,
  webPositions,
  webIntensity = "subtle",
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative overflow-hidden pt-28 pb-16 md:pt-32 md:pb-24",
        SURFACE_STYLES[surface],
        className
      )}
    >
      {webPositions && webPositions.length > 0 && (
        <WebBackdrop
          theme={surface === "dark" ? "dark" : "light"}
          intensity={webIntensity}
          positions={webPositions}
        />
      )}
      <div
        className={cn(
          "relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8",
          containerClassName
        )}
      >
        {children}
      </div>
    </section>
  );
}
