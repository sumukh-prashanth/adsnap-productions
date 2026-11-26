"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Layers,
  PenTool,
  Search,
  TrendingUp,
} from "lucide-react";
import { gsap, registerGSAP } from "@/lib/motion/gsap";
import { MOTION_EASE } from "@/lib/motion/config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  DEFAULT_ACTIVE_PROCESS_INDEX,
  PROCESS_STEPS,
  type ProcessIconName,
} from "@/data/process";
import { cn } from "@/lib/utils/cn";

const ICON_MAP: Record<ProcessIconName, typeof Search> = {
  Search,
  Layers,
  PenTool,
  Code2,
  TrendingUp,
};

const CARD_ROTATE_Y = [15, 8, 0, -8, -15] as const;

/**
 * Refined Our Process (#process) Section.
 * Features vanishing-point perspective grid floor, animated corner wireframe curves,
 * 5 interactive 3D-tilted glassmorphic cards (03 — Design active initially),
 * animated horizontal progress timeline, and bottom "Let's Work Together" CTA.
 */
export function ProcessSection() {
  const reducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(DEFAULT_ACTIVE_PROCESS_INDEX);

  const sectionRef = useRef<HTMLElement | null>(null);
  const ambientRef = useRef<HTMLDivElement | null>(null);
  const wireframePathsRef = useRef<SVGSVGElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const line1Ref = useRef<HTMLSpanElement | null>(null);
  const line2Ref = useRef<HTMLSpanElement | null>(null);
  const supportRef = useRef<HTMLDivElement | null>(null);
  const cardWrappersRef = useRef<(HTMLDivElement | null)[]>([]);
  const cardsContainerRef = useRef<HTMLDivElement | null>(null);
  const timelineTrackRef = useRef<HTMLDivElement | null>(null);
  const isScrubbingRef = useRef(false);
  const scrollRafRef = useRef(0);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);

  // GSAP Scroll-triggered Entrance Sequence (plays once)
  useEffect(() => {
    if (!sectionRef.current) return;
    registerGSAP();

    const ctx = gsap.context(() => {
      const wirePaths = wireframePathsRef.current
        ? Array.from(
            wireframePathsRef.current.querySelectorAll<SVGPathElement>("path")
          )
        : [];

      if (reducedMotion) {
        gsap.set(
          [
            ambientRef.current,
            labelRef.current,
            line1Ref.current,
            line2Ref.current,
            supportRef.current,
            timelineRef.current,
            ctaRef.current,
            ...cardWrappersRef.current,
          ],
          { opacity: 1, x: 0, y: 0, scale: 1 }
        );
        return;
      }

      // Prepare wireframe stroke-draw
      wirePaths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      // 1. Background lighting fades in
      tl.fromTo(
        ambientRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.7, ease: "power2.out" }
      );

      // 2. Corner wireframe curves draw into view
      if (wirePaths.length > 0) {
        tl.to(
          wirePaths,
          {
            strokeDashoffset: 0,
            duration: 1.2,
            stagger: 0.04,
            ease: "power2.out",
          },
          "-=0.45"
        );
      }

      // 3 & 4. Label & Heading reveal upward
      tl.fromTo(
        labelRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" },
        "-=0.95"
      )
        .fromTo(
          [line1Ref.current, line2Ref.current],
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power3.out",
          },
          "-=0.3"
        )
        // 5. Supporting paragraph fades in from right
        .fromTo(
          supportRef.current,
          { opacity: 0, x: 24 },
          { opacity: 1, x: 0, duration: 0.55, ease: "power3.out" },
          "-=0.4"
        )
        // 6. Five cards enter sequentially
        .fromTo(
          cardWrappersRef.current.filter(Boolean),
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
            ease: "power3.out",
          },
          "-=0.3"
        )
        // 7. Timeline & CTA reveal
        .fromTo(
          timelineRef.current,
          { opacity: 0, scaleX: 0.85 },
          { opacity: 1, scaleX: 1, duration: 0.55, ease: "power3.out" },
          "-=0.25"
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, scale: 0.94, y: 12 },
          { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: "power3.out" },
          "-=0.3"
        );
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion]);

  const handleSelectStep = (idx: number) => {
    setActiveIndex(idx);
    const container = cardsContainerRef.current;
    const wrapperEl = cardWrappersRef.current[idx];
    if (container && wrapperEl && window.innerWidth < 1024) {
      const targetLeft =
        wrapperEl.offsetLeft -
        (container.clientWidth - wrapperEl.clientWidth) / 2;
      container.scrollTo({
        left: Math.max(0, targetLeft),
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }
  };

  const handleCardsScroll = () => {
    if (
      typeof window === "undefined" ||
      window.innerWidth >= 1024 ||
      !cardsContainerRef.current
    ) {
      return;
    }
    if (scrollRafRef.current) return;
    scrollRafRef.current = requestAnimationFrame(() => {
      scrollRafRef.current = 0;
      const container = cardsContainerRef.current;
      if (!container) return;
      const center = container.scrollLeft + container.clientWidth / 2;
      let closestIdx = 0;
      let closestDist = Infinity;
      cardWrappersRef.current.forEach((el, idx) => {
        if (!el) return;
        const elCenter = el.offsetLeft + el.clientWidth / 2;
        const dist = Math.abs(elCenter - center);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });
      setActiveIndex(closestIdx);
    });
  };

  const scrubTimelineAtClientX = (clientX: number) => {
    const track = timelineTrackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const idx = Math.round(ratio * (PROCESS_STEPS.length - 1));
    if (idx !== activeIndex) {
      handleSelectStep(idx);
    }
  };

  const progressPercentage =
    PROCESS_STEPS.length > 1
      ? (activeIndex / (PROCESS_STEPS.length - 1)) * 100
      : 0;

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-label="Our Process"
      className="relative overflow-hidden bg-[#060504] py-24 md:py-32 text-white"
    >
      {/* 1. Ambient Orange Lighting */}
      <div
        ref={ambientRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div
          className="absolute left-1/2 top-[52%] h-[460px] w-[780px] -translate-x-1/2 -translate-y-1/2"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(244, 119, 54, 0.2) 0%, rgba(6, 5, 4, 0) 70%)",
          }}
        />
      </div>

      {/* 2. Corner Wireframe Strands (Top-Right & Bottom-Left) */}
      <motion.svg
        ref={wireframePathsRef}
        aria-hidden="true"
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
        animate={reducedMotion ? undefined : { opacity: [0.5, 0.72, 0.5] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        {/* Top-right flowing wireframe mesh */}
        <g stroke="#F47736" strokeOpacity="0.45" strokeWidth="0.9">
          <path d="M 1120 0 Q 1240 160 1440 220" />
          <path d="M 1170 0 Q 1275 130 1440 175" />
          <path d="M 1225 0 Q 1315 100 1440 130" />
          <path d="M 1285 0 Q 1355 70 1440 85" />
          <path d="M 1190 45 Q 1310 15 1420 0" strokeOpacity="0.32" />
          <path d="M 1235 110 Q 1340 75 1440 45" strokeOpacity="0.32" />
          <path d="M 1295 168 Q 1370 135 1440 115" strokeOpacity="0.32" />
        </g>

        {/* Bottom-left flowing wireframe mesh */}
        <g stroke="#F47736" strokeOpacity="0.45" strokeWidth="0.9">
          <path d="M 0 650 Q 180 730 300 900" />
          <path d="M 0 700 Q 145 770 245 900" />
          <path d="M 0 755 Q 110 810 190 900" />
          <path d="M 0 810 Q 75 845 130 900" />
          <path d="M 0 725 Q 95 795 205 845" strokeOpacity="0.32" />
          <path d="M 0 785 Q 75 835 155 885" strokeOpacity="0.32" />
        </g>
      </motion.svg>

      {/* 3. Cinematic Perspective Grid Floor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-80 overflow-hidden"
        style={{ perspective: "540px" }}
      >
        <div
          className="absolute inset-x-[-25%] bottom-[-18%] h-[380px]"
          style={{
            transform: "rotateX(70deg)",
            transformOrigin: "bottom center",
            backgroundImage:
              "linear-gradient(to right, rgba(244, 119, 54, 0.34) 1px, transparent 1px), linear-gradient(to bottom, rgba(244, 119, 54, 0.28) 1px, transparent 1px)",
            backgroundSize: "64px 52px",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 35%, #000 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.65) 35%, #000 100%)",
          }}
        />
        {/* Floor orange ambient reflection pools */}
        <div
          className="absolute inset-x-0 bottom-4 mx-auto h-24 max-w-4xl blur-2xl"
          style={{
            background:
              "radial-gradient(ellipse at 50% 60%, rgba(244, 119, 54, 0.42) 0%, rgba(244, 119, 54, 0.12) 45%, rgba(6, 5, 4, 0) 78%)",
          }}
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Two-Column Editorial Header */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-4">
            <span
              ref={labelRef}
              className="caption-3 inline-block font-mono tracking-widest text-[#F47736] uppercase"
            >
              OUR PROCESS
            </span>
            <h2 className="text-4xl font-semibold leading-none tracking-tight text-white sm:text-5xl lg:text-6xl [text-wrap:balance]">
              <span ref={line1Ref} className="block">
                A clear process
              </span>
              <span ref={line2Ref} className="block mt-1">
                for{" "}
                <span className="text-[#F47736] [font-style:italic]">
                  extraordinary
                </span>{" "}
                results.
              </span>
            </h2>
          </div>

          <div
            ref={supportRef}
            className="lg:col-span-5 flex items-start gap-4 lg:pb-2"
          >
            <span
              aria-hidden="true"
              className="mt-1 h-12 w-px shrink-0 bg-[#F47736]/80"
            />
            <p className="body-3 text-[#A0A0A0] [text-wrap:pretty]">
              A structured, collaborative and creative process that turns your
              ideas into measurable digital impact.
            </p>
          </div>
        </div>

        {/* Five 3D Perspective Process Cards */}
        <div
          ref={cardsContainerRef}
          onScroll={handleCardsScroll}
          className="flex lg:grid lg:grid-cols-5 items-stretch gap-4 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-smooth py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ perspective: "1200px" }}
        >
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = ICON_MAP[step.iconName];
            const isActive = idx === activeIndex;
            const desktopRotateY = CARD_ROTATE_Y[idx] ?? 0;

            return (
              <div
                key={step.id}
                ref={(el) => {
                  cardWrappersRef.current[idx] = el;
                }}
                className="shrink-0 w-[78vw] sm:w-[46vw] lg:w-auto snap-center flex"
                style={{
                  transform: reducedMotion
                    ? undefined
                    : `rotateY(${desktopRotateY}deg)`,
                  transformStyle: "preserve-3d",
                }}
              >
                <motion.button
                  type="button"
                  onClick={() => handleSelectStep(idx)}
                  aria-pressed={isActive}
                  aria-label={`Step ${step.number}: ${step.title}`}
                  animate={
                    reducedMotion
                      ? undefined
                      : {
                          scale: isActive ? 1.05 : 0.95,
                          y: isActive ? -8 : 0,
                        }
                  }
                  transition={{ duration: 0.4, ease: MOTION_EASE }}
                  className={cn(
                    "group relative flex w-full flex-col justify-between rounded-2xl p-6 text-left backdrop-blur-md",
                    "transition-[border-color,background-color,box-shadow] duration-300 cursor-pointer",
                    "focus-visible:outline-2 focus-visible:outline-[#F47736] focus-visible:outline-offset-2",
                    isActive
                      ? "z-20 border border-[#F47736] bg-[#16100B]/92 shadow-[0_0_40px_rgba(244,119,54,0.32)]"
                      : "z-10 border border-white/15 bg-[#110F0D]/75 hover:border-[#F47736]/55"
                  )}
                >
                  <div className="space-y-5">
                    <span
                      className={cn(
                        "block text-4xl font-semibold font-mono leading-none transition-colors duration-300",
                        isActive ? "text-white/30" : "text-white/15"
                      )}
                    >
                      {step.number}
                    </span>

                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#F47736]/30 bg-[#F47736]/10 text-[#F47736]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="title-1 text-white">{step.title}</h3>
                      <p className="body-6 text-[#A0A0A0] [text-wrap:pretty]">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Soft orange reflection near lower card edge */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none mt-6 block h-px w-full transition-opacity duration-300",
                      isActive ? "opacity-100" : "opacity-25"
                    )}
                    style={{
                      background:
                        "linear-gradient(to right, transparent, rgba(244, 119, 54, 0.9), transparent)",
                    }}
                  />
                </motion.button>
              </div>
            );
          })}
        </div>

        {/* Interactive Horizontal Progress Timeline */}
        <div ref={timelineRef} className="mx-auto max-w-3xl px-4">
          <div
            ref={timelineTrackRef}
            onPointerDown={(e) => {
              isScrubbingRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              scrubTimelineAtClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (isScrubbingRef.current) {
                scrubTimelineAtClientX(e.clientX);
              }
            }}
            onPointerUp={() => {
              isScrubbingRef.current = false;
            }}
            onPointerCancel={() => {
              isScrubbingRef.current = false;
            }}
            className="relative flex items-center justify-between touch-none select-none"
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-4 top-1/2 h-px -translate-y-1/2 bg-white/20"
            />

            <motion.div
              aria-hidden="true"
              className="absolute left-4 top-1/2 h-0.5 -translate-y-1/2 bg-[#F47736]"
              style={{ maxWidth: "calc(100% - 2rem)" }}
              animate={{
                width: `calc((100% - 2rem) * ${progressPercentage / 100})`,
              }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 260, damping: 28 }
              }
            />

            {/* Smoothly gliding active orange ring */}
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 z-20 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#F47736] bg-[#111111] shadow-[0_0_18px_rgba(244,119,54,0.95)]"
              animate={{
                left: `calc(1rem + (100% - 2rem) * ${progressPercentage / 100})`,
              }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 260, damping: 28 }
              }
            />

            {PROCESS_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              const isCompleted = idx < activeIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => handleSelectStep(idx)}
                  aria-label={`Select step ${step.number}: ${step.title}`}
                  aria-current={isActive ? "step" : undefined}
                  className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full cursor-pointer"
                >
                  <span
                    className={cn(
                      "block rounded-full transition-[width,height,background-color,border-color,opacity] duration-300",
                      isActive
                        ? "h-2.5 w-2.5 opacity-0"
                        : isCompleted
                          ? "h-2.5 w-2.5 border border-[#F47736] bg-[#F47736]"
                          : "h-2.5 w-2.5 border border-white/60 bg-[#060504] hover:border-[#F47736]"
                    )}
                  />
                </button>
              );
            })}
          </div>

          {/* Smooth-Sliding Step Navigation Pill with Numbers */}
          <div className="mt-6 flex items-center justify-center">
            <div className="inline-flex items-center gap-3.5 rounded-full border border-[#F47736]/40 bg-[#111111]/85 px-3 py-2 backdrop-blur-md">
              <button
                type="button"
                onClick={() =>
                  handleSelectStep(
                    (activeIndex - 1 + PROCESS_STEPS.length) %
                      PROCESS_STEPS.length
                  )
                }
                aria-label="Previous process step"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-300 hover:border-[#F47736] hover:text-[#F47736] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Process steps"
              >
                {PROCESS_STEPS.map((step, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={`pill-${step.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Step ${step.number}: ${step.title}`}
                      onClick={() => handleSelectStep(idx)}
                      className={cn(
                        "h-2 rounded-full transition-[width,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer",
                        isActive
                          ? "w-6 bg-[#F47736]"
                          : "w-2 bg-white/45 hover:bg-white/80"
                      )}
                    />
                  );
                })}
              </div>

              <span className="caption-4 font-mono text-[#A0A0A0] px-1">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(PROCESS_STEPS.length).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={() =>
                  handleSelectStep((activeIndex + 1) % PROCESS_STEPS.length)
                }
                aria-label="Next process step"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white transition-colors duration-300 hover:border-[#F47736] hover:text-[#F47736] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Center CTA */}
        <div ref={ctaRef} className="flex justify-center pt-2">
          <Link
            href="/#contact"
            className="button-md inline-flex items-center gap-2 rounded-full bg-[#F47736] px-7 py-3.5 text-[#111111] transition-[transform,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03] hover:bg-[#FF8547] hover:shadow-[0_0_32px_rgba(244,119,54,0.45)] active:scale-[0.98]"
          >
            Let&apos;s Work Together
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
