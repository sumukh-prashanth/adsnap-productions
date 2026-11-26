"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/types";
import { MOTION_EASE } from "@/lib/motion/config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils/cn";

interface FloatingProjectDisplayProps {
  project: ProjectItem;
  direction: number;
  onHoverChange?: (hovered: boolean) => void;
}

function MediumVisual({ project }: { project: ProjectItem }) {
  if (project.coverImage) {
    return (
      <div className="relative flex h-full w-full items-center justify-center p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 55% 45%, rgba(244, 119, 54, 0.25) 0%, rgba(17, 17, 17, 0) 68%)",
          }}
        />
        <Image
          src={project.coverImage}
          alt={project.title}
          width={800}
          height={600}
          className="relative z-10 max-h-56 w-auto object-contain select-none"
        />
      </div>
    );
  }

  // Clean editorial visual frame for non-photo mediums (no fake client screenshots)
  return (
    <div className="relative flex h-full w-full items-center justify-center p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 55% 45%, rgba(244, 119, 54, 0.22) 0%, rgba(17, 17, 17, 0) 70%)",
        }}
      />
      <div className="relative z-10 w-full max-w-xs rounded-xl border border-white/10 bg-[#141414]/90 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="h-2 w-12 rounded-full bg-[#F47736]" />
          <span className="caption-5 font-mono text-[#A0A0A0]">
            {project.medium.toUpperCase()}
          </span>
        </div>
        <div className="h-20 rounded-lg border border-white/10 bg-black/40 flex items-center justify-center">
          <span className="caption-4 font-mono text-white/50">
            {project.category}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="h-3 rounded bg-white/10" />
          <div className="h-3 rounded bg-white/5" />
        </div>
      </div>
    </div>
  );
}

/**
 * Floating Central Project Display.
 * Floats freely in the center of the 3D grid tunnel with an illuminated #F47736 border,
 * subtle 3D perspective tilt, and smooth scroll-driven transitions.
 */
export function FloatingProjectDisplay({
  project,
  direction,
  onHoverChange,
}: FloatingProjectDisplayProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className="relative mx-auto w-full max-w-4xl px-4"
      style={{ perspective: "1200px" }}
    >
      {/* Gentle floating wrapper */}
      <motion.div
        animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
        transition={{
          duration: 4.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative z-30"
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={project.id}
            custom={direction}
            initial={
              reducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    x: direction >= 0 ? 220 : -220,
                    rotateY: direction >= 0 ? 20 : -20,
                    scale: 0.9,
                  }
            }
            animate={{
              opacity: 1,
              x: 0,
              rotateY: reducedMotion ? 0 : -3,
              scale: 1,
            }}
            exit={
              reducedMotion
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    x: direction >= 0 ? -220 : 220,
                    rotateY: direction >= 0 ? -20 : 20,
                    scale: 0.9,
                  }
            }
            transition={{ duration: 0.55, ease: MOTION_EASE }}
          >
            <Link
              href={project.href}
              onMouseEnter={() => onHoverChange?.(true)}
              onMouseLeave={() => onHoverChange?.(false)}
              onFocus={() => onHoverChange?.(true)}
              onBlur={() => onHoverChange?.(false)}
              aria-label={`View ${project.title} case study`}
              className={cn(
                "group relative z-30 grid grid-cols-1 overflow-hidden rounded-2xl md:grid-cols-12 cursor-pointer",
                "border border-[#F47736]/85 bg-[#0C0A09]/92 backdrop-blur-md",
                "shadow-[0_0_45px_rgba(244,119,54,0.22),0_28px_60px_rgba(0,0,0,0.8)]",
                "transition-[border-color,box-shadow] duration-300 hover:border-[#F47736] hover:shadow-[0_0_60px_rgba(244,119,54,0.34),0_28px_60px_rgba(0,0,0,0.85)]"
              )}
            >
              {/* Left Info Column */}
              <div className="md:col-span-6 flex flex-col justify-between gap-6 p-6 sm:p-8 lg:p-10">
                <motion.div
                  initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.1, ease: MOTION_EASE }}
                  className="space-y-3"
                >
                  <span className="caption-3 inline-block font-mono tracking-wider text-[#F47736] uppercase">
                    {project.category}
                  </span>
                  <h2 className="text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl [text-wrap:balance]">
                    {project.title}
                  </h2>
                  <p className="body-6 max-w-sm text-[#A0A0A0] [text-wrap:pretty]">
                    {project.summary}
                  </p>
                </motion.div>

                <motion.div
                  initial={reducedMotion ? undefined : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.18, ease: MOTION_EASE }}
                >
                  <span className="button-sm inline-flex items-center gap-2 rounded-full border border-[#F47736]/75 bg-transparent px-4 py-2 text-white transition-colors duration-300 group-hover:bg-[#F47736]">
                    View Project
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </motion.div>
              </div>

              {/* Right Visual Column */}
              <motion.div
                initial={reducedMotion ? undefined : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.12, ease: MOTION_EASE }}
                className="md:col-span-6 relative min-h-[220px] sm:min-h-[280px] md:min-h-[340px] border-t border-white/10 md:border-t-0 md:border-l bg-[#080706]/80"
              >
                <MediumVisual project={project} />
              </motion.div>
            </Link>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Floor shadow & warm orange reflection pool beneath floating display */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto mt-6 h-8 w-3/4 rounded-full blur-2xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(244, 119, 54, 0.55) 0%, rgba(0, 0, 0, 0) 72%)",
        }}
      />
    </div>
  );
}
