"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { TeamMemberProfile } from "@/data/team";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION_EASE } from "@/lib/motion/config";
import { cn } from "@/lib/utils/cn";

export interface FanGeometry {
  rotateZ: number;
  rotateY: number;
  translateY: number;
}

interface WedgeShape {
  /** CSS clip-path polygon matching the SVG viewBox (0 0 200 400). */
  clipPath: string;
  /** SVG path in 0 0 200 400 with rounded corners for the glowing border. */
  borderPath: string;
}

const WEDGE_SHAPES: WedgeShape[] = [
  // 01 — Outer left: tapers inward toward mascot
  {
    clipPath: "polygon(4% 8%, 97% 3%, 94% 90%, 20% 76%)",
    borderPath:
      "M 14 31 L 186 13 Q 194 12 194 20 L 188 352 Q 188 360 180 357 L 46 307 Q 38 304 36 296 L 8 40 Q 7 32 14 31 Z",
  },
  // 02 — Inner left: subtle inward taper
  {
    clipPath: "polygon(4% 4%, 97% 2%, 92% 96%, 14% 87%)",
    borderPath:
      "M 14 16 L 186 8 Q 194 8 194 16 L 184 376 Q 184 384 176 382 L 34 350 Q 26 348 24 340 L 8 24 Q 7 16 14 16 Z",
  },
  // 03 — Center: balanced wedge with pointed bottom
  {
    clipPath: "polygon(4% 2%, 96% 2%, 90% 90%, 50% 98%, 10% 90%)",
    borderPath:
      "M 15 8 L 185 8 Q 192 8 191 16 L 180 352 Q 180 360 172 363 L 106 390 Q 100 392 94 390 L 28 363 Q 20 360 20 352 L 8 16 Q 8 8 15 8 Z",
  },
  // 04 — Inner right: subtle inward taper
  {
    clipPath: "polygon(3% 2%, 96% 4%, 86% 87%, 8% 96%)",
    borderPath:
      "M 14 8 L 186 16 Q 193 16 192 24 L 176 340 Q 174 348 166 350 L 24 382 Q 16 384 16 376 L 6 16 Q 6 8 14 8 Z",
  },
  // 05 — Outer right: tapers inward toward mascot
  {
    clipPath: "polygon(3% 3%, 96% 8%, 80% 76%, 6% 90%)",
    borderPath:
      "M 14 13 L 186 31 Q 193 32 192 40 L 164 296 Q 162 304 154 307 L 20 357 Q 12 360 12 352 L 6 20 Q 6 12 14 13 Z",
  },
];

interface TeamCardProps {
  member: TeamMemberProfile;
  cardIndex: number;
  fan: FanGeometry;
  isActive: boolean;
  isLocked: boolean;
  isDimmed: boolean;
  nameRef?: (el: HTMLHeadingElement | null) => void;
  onHoverStart: () => void;
  onHoverEnd: () => void;
  onSelect: () => void;
}

/**
 * Tapered Radial Wedge Profile Card matching the ADSNAP reference composition.
 * Uses synchronized SVG border + CSS clip-path on desktop/tablet to create the
 * converging fan/triangle silhouette behind the central mascot.
 */
export function TeamCard({
  member,
  cardIndex,
  fan,
  isActive,
  isLocked,
  isDimmed,
  nameRef,
  onHoverStart,
  onHoverEnd,
  onSelect,
}: TeamCardProps) {
  const reducedMotion = useReducedMotion();
  const wedge = WEDGE_SHAPES[cardIndex] ?? WEDGE_SHAPES[0];

  const portraitSrc =
    member.portrait ?? member.portraitDefault ?? member.portraitActive ?? null;

  return (
    <motion.button
      type="button"
      onMouseEnter={onHoverStart}
      onMouseLeave={onHoverEnd}
      onFocus={onHoverStart}
      onBlur={onHoverEnd}
      onClick={onSelect}
      aria-pressed={isLocked}
      aria-expanded={isActive}
      aria-label={`${member.index} — ${member.name}, ${member.role}. ${
        isLocked
          ? "Profile locked open. Click to close."
          : "Click to lock profile details open."
      }`}
      animate={
        reducedMotion
          ? {
              opacity: isDimmed ? 0.65 : 1,
              scale: isActive ? 1.03 : 1,
            }
          : {
              y: isActive
                ? -22
                : [fan.translateY, fan.translateY - 4, fan.translateY],
              scale: isActive ? 1.07 : isDimmed ? 0.97 : 1,
              rotateZ: isActive ? 0 : fan.rotateZ,
              rotateY: isActive ? 0 : fan.rotateY,
              opacity: isDimmed ? 0.65 : 1,
            }
      }
      transition={
        isActive || reducedMotion
          ? { duration: 0.36, ease: MOTION_EASE }
          : {
              y: {
                duration: 4.4,
                delay: cardIndex * 0.45,
                repeat: Infinity,
                ease: "easeInOut",
              },
              default: { duration: 0.42, ease: MOTION_EASE },
            }
      }
      whileTap={reducedMotion ? undefined : { scale: 0.98 }}
      style={{ transformStyle: "preserve-3d" }}
      className={cn(
        "group relative flex w-full flex-col justify-between text-left cursor-pointer",
        "min-h-[260px] sm:min-h-[300px] md:min-h-[390px] lg:min-h-[430px]",
        "focus-visible:outline-none",
        isActive ? "z-40" : "z-20"
      )}
    >
      {/* CLIPPED WEDGE INTERIOR (Desktop/Tablet tapered wedge, Mobile clean rounded card) */}
      <div
        style={{ ["--wedge-clip" as string]: wedge.clipPath }}
        className={cn(
          "relative flex flex-1 w-full flex-col justify-between overflow-hidden p-4 sm:p-5",
          "rounded-2xl border border-white/20 md:rounded-none md:border-0",
          "md:[clip-path:var(--wedge-clip)]"
        )}
      >
        {/* Base Studio Gradient */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 transition-opacity duration-300",
            isActive ? "opacity-100" : "opacity-0"
          )}
          style={{
            background:
              "linear-gradient(180deg, #1E1109 0%, #8A390E 36%, #2A1409 66%, #C85316 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 transition-opacity duration-300",
            isActive ? "opacity-0" : "opacity-100"
          )}
          style={{
            background:
              "linear-gradient(180deg, #18181A 0%, #141416 55%, #0B0B0C 100%)",
          }}
        />

        {/* Member Portrait (Full-bleed vertical framing, head & hoodie uncropped) */}
        {portraitSrc && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-6 bottom-12 md:top-8 md:bottom-16"
          >
            <Image
              src={portraitSrc}
              alt=""
              fill
              unoptimized
              sizes="(max-width: 768px) 45vw, 220px"
              className="object-cover object-top"
            />
          </div>
        )}

        {/* Bottom readability scrim so name & role stay crisp over portrait */}
        {portraitSrc && (
          <>
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-x-0 bottom-0 h-1/2 transition-opacity duration-300",
                isActive ? "opacity-100" : "opacity-0"
              )}
              style={{
                background:
                  "linear-gradient(to top, rgba(160, 66, 18, 0.94) 0%, rgba(42, 20, 9, 0.72) 55%, transparent 100%)",
              }}
            />
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-x-0 bottom-0 h-1/2 transition-opacity duration-300",
                isActive ? "opacity-0" : "opacity-100"
              )}
              style={{
                background:
                  "linear-gradient(to top, rgba(11, 11, 12, 0.96) 0%, rgba(14, 14, 16, 0.72) 52%, transparent 100%)",
              }}
            />
          </>
        )}

        {/* TOP-LEFT: Step Number + Short Orange Line */}
        <div className="relative z-10 pt-2 md:pt-3 md:pl-1">
          <span
            className={cn(
              "font-mono caption-3 tracking-wider transition-colors duration-300",
              isActive ? "text-white" : "text-white/85"
            )}
          >
            {member.index}
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "mt-1 block h-0.5 rounded-full transition-all duration-300",
              isActive ? "w-8 bg-[#F47736]" : "w-5 bg-[#F47736]/85"
            )}
          />
        </div>

        {/* LOWER-MIDDLE: Member Name & Role (Positioned inside wider safe zone of wedge) */}
        <div
          className={cn(
            "relative z-10 space-y-1.5 pb-2 md:pb-24 lg:pb-28",
            cardIndex === 0 && "md:pl-7 lg:pl-8 md:pr-2",
            cardIndex === 1 && "md:pl-5 md:pr-2",
            cardIndex === 2 && "md:px-4",
            cardIndex === 3 && "md:pl-2 md:pr-5",
            cardIndex === 4 && "md:pl-2 md:pr-7 lg:pr-8"
          )}
        >
          <h3
            ref={nameRef}
            className="inline-block max-w-full title-3 sm:title-2 font-semibold text-white leading-tight"
          >
            {member.name}
          </h3>
          <p
            className={cn(
              "font-mono text-[10px] uppercase tracking-wider leading-snug",
              member.isRolePlaceholder ? "text-white/60" : "text-white/85"
            )}
          >
            {member.role}
          </p>
        </div>
      </div>

      {/* CRISP SVG WEDGE BORDER OVERLAY (Desktop/Tablet — never clipped by clip-path) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 400"
        preserveAspectRatio="none"
        className="pointer-events-none hidden md:block absolute inset-0 h-full w-full overflow-visible"
      >
        <path
          d={wedge.borderPath}
          fill="none"
          stroke={isActive ? "#F47736" : "rgba(255, 255, 255, 0.28)"}
          strokeWidth={isActive ? 2.2 : 1.25}
          vectorEffect="non-scaling-stroke"
          style={
            isActive
              ? { filter: "drop-shadow(0 0 12px rgba(244, 119, 54, 0.75))" }
              : undefined
          }
          className="transition-all duration-300 group-hover:stroke-[#F47736]/85"
        />
      </svg>
    </motion.button>
  );
}
