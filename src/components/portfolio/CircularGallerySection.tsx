"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ChevronLeft, ChevronRight } from "lucide-react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { PROJECTS } from "@/data/projects";
import { cn } from "@/lib/utils/cn";
import { GridTunnel3D } from "./GridTunnel3D";
import { FloatingProjectDisplay } from "./FloatingProjectDisplay";

const AUTO_ADVANCE_MS = 3000;

/**
 * Lightweight CSS perspective grid fallback for mobile, reduced-motion, or non-WebGL devices.
 */
function GridTunnelFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#050505]"
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 55%, rgba(244, 119, 54, 0.2) 0%, rgba(5, 5, 5, 0.92) 72%)",
        }}
      />
    </div>
  );
}

/**
 * 360° Interactive Portfolio Gallery.
 * Auto-advances every 3 seconds and pauses automatically when hovered/focused.
 */
export function CircularGallerySection() {
  const reducedMotion = useReducedMotion();

  const [isMobile, setIsMobile] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const show3D = !isMobile && !reducedMotion && !webglFailed;
  const total = PROJECTS.length;

  // Automatic 3-second progression; pauses when cursor hovers the floating display
  useEffect(() => {
    if (reducedMotion || isPaused || total <= 1) return;

    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [reducedMotion, isPaused, total]);

  const goToProject = useCallback(
    (targetIndex: number) => {
      const wrapped = ((targetIndex % total) + total) % total;
      setDirection(targetIndex >= activeIndex ? 1 : -1);
      setActiveIndex(wrapped);
    },
    [activeIndex, total]
  );

  const handleSkipGallery = useCallback(() => {
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = touchStartXRef.current - endX;
    touchStartXRef.current = null;

    if (Math.abs(delta) > 40) {
      goToProject(delta > 0 ? activeIndex + 1 : activeIndex - 1);
    }
  };

  const currentProject = PROJECTS[activeIndex] ?? PROJECTS[0];

  return (
    <section
      id="portfolio"
      aria-label="ADSNAP Interactive Portfolio Gallery"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative flex min-h-screen w-full flex-col items-center justify-between overflow-hidden bg-[#050505] pt-24 pb-10"
    >
      {/* Consistent 3D Grid Tunnel Environment */}
      {show3D ? (
        <GridTunnel3D onWebGLError={() => setWebglFailed(true)} />
      ) : (
        <GridTunnelFallback />
      )}

      {/* Top Exhibition Badge & Skip Control */}
      <div className="relative z-20 w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111111]/80 px-3 py-1 backdrop-blur-md">
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  isPaused ? "bg-white/60" : "bg-[#F47736]"
                )}
              />
              <span className="caption-4 font-mono text-white/90">
                360° PORTFOLIO GALLERY
              </span>
            </div>
            <p className="caption-4 text-[#A0A0A0]">
              {isPaused
                ? "Paused on hover · Click to open project"
                : "Auto-advancing every 3s · Hover project to pause"}
            </p>
          </div>

          <button
            type="button"
            onClick={handleSkipGallery}
            aria-label="Skip gallery to contact section"
            className="button-sm inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#111111]/80 px-3.5 py-2 text-white/85 backdrop-blur-md transition-colors duration-300 hover:border-[#F47736] hover:text-white cursor-pointer"
          >
            Skip gallery
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Center Floating Project Display */}
      <div className="relative z-20 flex w-full flex-1 items-center justify-center py-6">
        <FloatingProjectDisplay
          project={currentProject}
          direction={direction}
          onHoverChange={setIsPaused}
        />
      </div>

      {/* Bottom Project Navigation Pill */}
      <div className="relative z-20 flex items-center justify-center px-4">
        <div className="inline-flex items-center gap-4 rounded-full border border-[#F47736]/40 bg-[#111111]/85 px-3 py-2 backdrop-blur-md">
          <button
            type="button"
            onClick={() => goToProject(activeIndex - 1)}
            aria-label="Previous project"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-300 hover:border-[#F47736] hover:text-[#F47736] cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Projects"
          >
            {PROJECTS.map((proj, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={proj.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Project ${idx + 1}: ${proj.title}`}
                  onClick={() => goToProject(idx)}
                  className={cn(
                    "h-2 rounded-full transition-[width,background-color] duration-300 cursor-pointer",
                    isActive
                      ? "w-5 bg-[#F47736]"
                      : "w-2 bg-white/50 hover:bg-white/80"
                  )}
                />
              );
            })}
          </div>

          <span className="caption-4 font-mono text-[#A0A0A0] px-1">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>

          <button
            type="button"
            onClick={() => goToProject(activeIndex + 1)}
            aria-label="Next project"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-300 hover:border-[#F47736] hover:text-[#F47736] cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
