"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGSAP } from "@/lib/motion/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ProcessCharacter } from "./ProcessCharacter";
import { ProcessCircle } from "./ProcessCircle";

/**
 * Website Development Process Section (#process).
 * Two-column composition on deep black (#050505) with warm orange lighting:
 * - Left: Curly-haired ADSNAP character in orange hoodie seated in black egg chair with laptop.
 * - Right: Large continuously rotating clockwise 5-stage circular workflow with stationary center code laptop.
 */
export function ProcessSection() {
  const reducedMotion = useReducedMotion();

  const sectionRef = useRef<HTMLElement | null>(null);
  const headingRef = useRef<HTMLDivElement | null>(null);
  const characterRef = useRef<HTMLDivElement | null>(null);
  const circleRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    registerGSAP();

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set([headingRef.current, characterRef.current, circleRef.current], {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
        });
        return;
      }

      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      tl.fromTo(
        headingRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" }
      )
        .fromTo(
          characterRef.current,
          { opacity: 0, x: -28, scale: 0.96 },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 0.75,
            ease: "power3.out",
            clearProps: "transform",
          },
          "-=0.4"
        )
        .fromTo(
          circleRef.current,
          { opacity: 0, scale: 0.92 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "transform",
          },
          "-=0.55"
        );
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-labelledby="process-heading"
      className="relative w-full overflow-x-clip bg-[#050505] py-20 sm:py-24 lg:py-28 text-white"
    >
      {/* Ambient Deep Black + Warm Orange Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 70% at 65% 55%, rgba(244,119,54,0.14) 0%, rgba(16,10,6,0.6) 48%, #050505 100%)",
          }}
        />
        <div
          className="absolute -left-24 bottom-12 h-[420px] w-[420px] rounded-full blur-[120px] opacity-40"
          style={{
            background:
              "radial-gradient(circle, rgba(244,119,54,0.45) 0%, transparent 72%)",
          }}
        />
        {/* Reflective Floor Horizon Glow */}
        <div
          className="absolute inset-x-0 bottom-0 h-28"
          style={{
            background:
              "linear-gradient(to top, rgba(244,119,54,0.16) 0%, rgba(5,5,5,0.85) 60%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-px opacity-45"
          style={{
            background:
              "linear-gradient(90deg, transparent 5%, rgba(244,119,54,0.7) 50%, transparent 95%)",
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Heading */}
        <div ref={headingRef} className="max-w-4xl space-y-3">
          <div className="inline-flex items-center gap-2">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#F47736]" />
            <span className="caption-3 font-mono tracking-[0.2em] text-[#F47736] uppercase">
              OUR PROCESS
            </span>
          </div>

          <h2
            id="process-heading"
            className="text-3xl sm:text-5xl lg:text-6xl font-semibold leading-[1.06] tracking-[-0.03em] [text-wrap:balance]"
          >
            <span className="bg-gradient-to-r from-white via-white to-white/75 bg-clip-text text-transparent">
              The Complete Website Development Process
            </span>
            <span className="mt-2 block text-xl sm:text-2xl lg:text-3xl font-medium tracking-[-0.015em] text-[#F47736]">
              A Step by Step Guide for{" "}
              <span className="font-mono font-semibold text-[#FF945C]">2026</span>
            </span>
          </h2>

          <span
            aria-hidden="true"
            className="mt-4 block h-[2px] w-32 rounded-full bg-gradient-to-r from-[#F47736] via-[#F47736]/60 to-transparent"
          />
        </div>

        {/* Two-Column Composition: Left Character (Egg Chair + Laptop) | Right Large Circular Workflow */}
        <div className="mt-10 lg:mt-8 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Side: Uncropped Character in Egg Chair with Laptop */}
          <div
            ref={characterRef}
            className="lg:col-span-5 flex items-center justify-center"
          >
            <ProcessCharacter className="max-w-[360px] sm:max-w-[420px] lg:max-w-[460px]" />
          </div>

          {/* Right Side: Large Continuously Rotating 5-Stage Circular Workflow */}
          <div
            ref={circleRef}
            className="lg:col-span-7 flex items-center justify-center"
          >
            <ProcessCircle />
          </div>
        </div>
      </div>
    </section>
  );
}
