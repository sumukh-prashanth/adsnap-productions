"use client";

import Image from "next/image";
import { forwardRef } from "react";
import { SITE_CONFIG } from "@/data/site";
import { cn } from "@/lib/utils/cn";

interface DimensionalLogoProps {
  isMobile?: boolean;
  className?: string;
}

/**
 * Renders the official ADSNAP PRODUCTIONS logo with clean GPU-composited depth
 * without heavy per-frame CSS filter passes.
 */
export const DimensionalLogo = forwardRef<HTMLDivElement, DimensionalLogoProps>(
  function DimensionalLogo({ isMobile = false, className }, ref) {
    return (
      <div
        ref={ref}
        className={cn(
          "relative select-none will-change-transform",
          "[transform-style:preserve-3d]",
          className
        )}
      >
        {/* Lightweight depth backing layer (no CSS filter overhead) */}
        {!isMobile && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              transform: "translate3d(0px, 5px, -10px)",
            }}
          >
            <Image
              src={SITE_CONFIG.logoPath}
              alt=""
              width={1024}
              height={309}
              priority
              className="h-auto w-full object-contain"
            />
          </div>
        )}

        {/* Primary official logo face */}
        <div className="relative" style={{ transform: "translateZ(2px)" }}>
          <Image
            src={SITE_CONFIG.logoPath}
            alt="ADSNAP PRODUCTIONS"
            width={1024}
            height={309}
            priority
            className="h-auto w-full object-contain"
          />
        </div>
      </div>
    );
  }
);
