"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { gsap, registerGSAP } from "@/lib/motion/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION_EASE } from "@/lib/motion/config";
import { TEAM_PROFILES, TEAM_SECTION_CONFIG } from "@/data/team";
import {
  TeamCard,
  TeamMascot,
  TeamProfilePanel,
  type FanGeometry,
} from "@/components/team";

const DESKTOP_FAN: FanGeometry[] = [
  { rotateZ: -5, rotateY: 14, translateY: 24 },
  { rotateZ: -2.2, rotateY: 7, translateY: 6 },
  { rotateZ: 0, rotateY: 0, translateY: -4 },
  { rotateZ: 2.2, rotateY: -7, translateY: 6 },
  { rotateZ: 5, rotateY: -14, translateY: 24 },
];

const MOBILE_FAN: FanGeometry[] = [
  { rotateZ: 0, rotateY: 0, translateY: 0 },
  { rotateZ: 0, rotateY: 0, translateY: 0 },
  { rotateZ: 0, rotateY: 0, translateY: 0 },
  { rotateZ: 0, rotateY: 0, translateY: 0 },
  { rotateZ: 0, rotateY: 0, translateY: 0 },
];

const PARTICLES = [
  { left: "10%", top: "24%", size: 3, delay: 0 },
  { left: "22%", top: "70%", size: 2, delay: 1.1 },
  { left: "36%", top: "18%", size: 2.5, delay: 0.6 },
  { left: "66%", top: "20%", size: 3, delay: 1.6 },
  { left: "80%", top: "66%", size: 2, delay: 0.9 },
  { left: "90%", top: "30%", size: 2.5, delay: 1.4 },
] as const;

/**
 * Interactive Cinematic Team Section (#team) matching IMAGE 1:
 * Top editorial heading, 4 large fan-arranged profile cards, large foreground
 * orange-hoodie mascot on black beanbag, right-side expanded profile panel
 * with animated curved orange connector, and bottom brand messaging.
 */
export function TeamSection() {
  const reducedMotion = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [lockedId, setLockedId] = useState<string | null>(null);

  const activeId = lockedId ?? hoveredId;
  const activeIndex = activeId
    ? TEAM_PROFILES.findIndex((m) => m.id === activeId)
    : -1;
  const activeMember = activeIndex >= 0 ? TEAM_PROFILES[activeIndex] : null;

  const sectionRef = useRef<HTMLElement | null>(null);
  const stageGridRef = useRef<HTMLDivElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const eyebrowRef = useRef<HTMLDivElement | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);
  const supportRef = useRef<HTMLParagraphElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const nameRefs = useRef<Record<string, HTMLHeadingElement | null>>({});
  const panelRef = useRef<HTMLElement | null>(null);
  const mascotWrapRef = useRef<HTMLDivElement | null>(null);
  const leftTaglineRef = useRef<HTMLDivElement | null>(null);
  const rightTaglineRef = useRef<HTMLDivElement | null>(null);

  const [connectorPath, setConnectorPath] = useState<{
    id: string;
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    d: string;
  } | null>(null);

  const computeConnector = useCallback(() => {
    if (!activeId || !stageGridRef.current || !panelRef.current) {
      setConnectorPath(null);
      return;
    }

    const nameEl = nameRefs.current[activeId];
    if (!nameEl) {
      setConnectorPath(null);
      return;
    }

    const containerRect = stageGridRef.current.getBoundingClientRect();
    const nameRect = nameEl.getBoundingClientRect();
    const panelRect = panelRef.current.getBoundingClientRect();

    // Ignore when mobile/hidden layout has zero dimensions
    if (
      containerRect.width === 0 ||
      nameRect.width === 0 ||
      panelRect.width === 0
    ) {
      setConnectorPath(null);
      return;
    }

    const x1 = nameRect.right - containerRect.left + 8;
    const y1 = nameRect.top + nameRect.height / 2 - containerRect.top;
    const x2 = panelRect.left - containerRect.left;
    const y2 =
      panelRect.top + Math.min(panelRect.height * 0.36, 155) - containerRect.top;

    const dx = Math.max(48, (x2 - x1) * 0.48);
    const d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;

    setConnectorPath({ id: activeId, x1, y1, x2, y2, d });
  }, [activeId]);

  useEffect(() => {
    if (!activeId) {
      setConnectorPath(null);
      return;
    }

    // Clear previous line immediately when switching members
    setConnectorPath(null);

    const raf = requestAnimationFrame(() => {
      computeConnector();
    });
    // Recalculate after card/panel spring transition settles
    const settleTimer = window.setTimeout(() => {
      computeConnector();
    }, 370);

    const observer =
      typeof ResizeObserver !== "undefined" && stageGridRef.current
        ? new ResizeObserver(() => computeConnector())
        : null;
    if (observer && stageGridRef.current) {
      observer.observe(stageGridRef.current);
    }

    window.addEventListener("resize", computeConnector);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(settleTimer);
      observer?.disconnect();
      window.removeEventListener("resize", computeConnector);
    };
  }, [activeId, computeConnector]);

  useEffect(() => {
    if (!lockedId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLockedId(null);
        setHoveredId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lockedId]);

  useEffect(() => {
    if (!sectionRef.current) return;
    registerGSAP();

    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean);

      if (reducedMotion) {
        gsap.set(
          [
            bgRef.current,
            eyebrowRef.current,
            headingRef.current,
            supportRef.current,
            mascotWrapRef.current,
            leftTaglineRef.current,
            rightTaglineRef.current,
            ...cards,
          ],
          { opacity: 1, x: 0, y: 0, scale: 1, rotateY: 0 }
        );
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
        bgRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.7, ease: "power2.out" }
      )
        .fromTo(
          eyebrowRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
          "-=0.45"
        )
        .fromTo(
          headingRef.current,
          { opacity: 0, y: 26 },
          { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" },
          "-=0.3"
        )
        .fromTo(
          supportRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" },
          "-=0.35"
        )
        .fromTo(
          cards,
          { opacity: 0, y: 42, rotateY: 16 },
          {
            opacity: 1,
            y: 0,
            rotateY: 0,
            duration: 0.65,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform",
          },
          "-=0.3"
        )
        .fromTo(
          mascotWrapRef.current,
          { opacity: 0, y: 56, scale: 0.92 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "transform",
          },
          "-=0.35"
        )
        .fromTo(
          leftTaglineRef.current,
          { opacity: 0, x: -32 },
          {
            opacity: 1,
            x: 0,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform",
          },
          "-=0.5"
        )
        .fromTo(
          rightTaglineRef.current,
          { opacity: 0, x: 32 },
          {
            opacity: 1,
            x: 0,
            duration: 0.65,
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

  const handleCardSelect = (id: string) => {
    setLockedId((prev) => (prev === id ? null : id));
  };

  const handlePanelClose = () => {
    setLockedId(null);
    setHoveredId(null);
  };

  return (
    <section
      id={TEAM_SECTION_CONFIG.id}
      ref={sectionRef}
      aria-labelledby="team-heading"
      className="relative w-full overflow-x-clip bg-[#0C0B0A] pt-20 pb-14 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-20 text-white"
    >
      {/* LAYER 1: DARK CINEMATIC ORANGE-AND-BLACK ENVIRONMENT */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Deep charcoal-to-black studio gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 72% 58% at 48% 46%, #2D180C 0%, #14110F 52%, #0A0909 100%)",
          }}
        />

        {/* Soft orange spotlight behind central mascot & cards */}
        <div
          className="absolute left-1/2 top-[58%] h-[480px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[120px] opacity-65"
          style={{
            background:
              "radial-gradient(circle, rgba(244,119,54,0.48) 0%, rgba(244,119,54,0.14) 50%, transparent 76%)",
          }}
        />

        {/* Fine orange light streaks near edges */}
        <svg
          viewBox="0 0 1440 720"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full opacity-55"
        >
          <path
            d="M-60 90 C 90 190, 120 350, -40 530"
            stroke="#F47736"
            strokeWidth="1.4"
            strokeOpacity="0.5"
          />
          <path
            d="M1500 100 C 1340 210, 1320 430, 1480 630"
            stroke="#F47736"
            strokeWidth="1.4"
            strokeOpacity="0.5"
          />
        </svg>

        {/* Subtle atmospheric particles */}
        {!reducedMotion &&
          PARTICLES.map((p, idx) => (
            <motion.span
              key={idx}
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
              }}
              animate={{
                y: [0, -14, 0],
                opacity: [0.25, 0.75, 0.25],
              }}
              transition={{
                duration: 5 + idx * 0.6,
                delay: p.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute rounded-full bg-[#F47736]"
            />
          ))}

        {/* Glowing Orange Reflective Floor */}
        <div
          className="absolute inset-x-0 bottom-0 h-36"
          style={{
            background:
              "linear-gradient(to top, rgba(244,119,54,0.22) 0%, rgba(244,119,54,0.06) 35%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-6 h-px opacity-65"
          style={{
            background:
              "linear-gradient(90deg, transparent 8%, rgba(244,119,54,0.75) 50%, transparent 92%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-px opacity-45"
          style={{
            background:
              "linear-gradient(90deg, transparent 18%, rgba(255,180,130,0.65) 50%, transparent 82%)",
          }}
        />
      </div>

      {/* FOREGROUND CONTAINER */}
      <div className="relative z-10 mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        {/* A. TOP HEADING */}
        <header className="mx-auto max-w-3xl text-center">
          <div
            ref={eyebrowRef}
            className="mb-3 inline-flex items-center justify-center gap-3"
          >
            <span aria-hidden="true" className="h-px w-8 bg-[#F47736]/80" />
            <span className="font-mono caption-3 tracking-[0.24em] text-[#F47736]">
              {TEAM_SECTION_CONFIG.eyebrow}
            </span>
            <span aria-hidden="true" className="h-px w-8 bg-[#F47736]/80" />
          </div>

          <h2
            id="team-heading"
            ref={headingRef}
            className="heading-3 sm:heading-2 lg:heading-1 font-bold text-white"
          >
            {TEAM_SECTION_CONFIG.headingPrefix}{" "}
            <span className="text-[#F47736]">
              {TEAM_SECTION_CONFIG.headingHighlight}
            </span>
          </h2>

          <p
            ref={supportRef}
            className="body-3 sm:body-2 mx-auto mt-3 max-w-2xl text-white/75"
          >
            {TEAM_SECTION_CONFIG.supportingText}
          </p>
        </header>

        {/* B + C + D: MAIN COMPOSITION (4 Fan Cards + Large Foreground Mascot + Right Profile Panel) */}
        <div
          ref={stageGridRef}
          className="relative mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_340px] items-start gap-8 lg:gap-6"
        >
          {/* Dynamic SVG Connecting Line (Selected Member Name -> Profile Panel Left Edge) */}
          <svg
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute inset-0 z-[35] h-full w-full overflow-visible"
          >
            <AnimatePresence mode="wait">
              {connectorPath && activeMember && connectorPath.id === activeMember.id && (
                <motion.g
                  key={connectorPath.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <motion.path
                    d={connectorPath.d}
                    fill="none"
                    stroke="#F47736"
                    strokeWidth="2"
                    strokeLinecap="round"
                    style={{
                      filter: "drop-shadow(0 0 6px rgba(244, 119, 54, 0.55))",
                    }}
                    initial={
                      reducedMotion ? { pathLength: 1 } : { pathLength: 0 }
                    }
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.38, ease: MOTION_EASE }}
                  />
                  <circle
                    cx={connectorPath.x1}
                    cy={connectorPath.y1}
                    r="4"
                    fill="#F47736"
                  />
                  <circle
                    cx={connectorPath.x2}
                    cy={connectorPath.y2}
                    r="4.5"
                    fill="#F47736"
                  />
                </motion.g>
              )}
            </AnimatePresence>
          </svg>

          {/* LEFT/CENTER STAGE: 4 LARGE FAN CARDS + LARGE FOREGROUND MASCOT */}
          <div
            className="relative flex flex-col items-center"
            style={{ perspective: "1200px" }}
          >
            {/* Desktop/Tablet 5 Large Fan Cards */}
            <div className="hidden md:grid md:grid-cols-5 md:gap-2 lg:gap-2.5 w-full max-w-[920px] relative z-20">
              {TEAM_PROFILES.map((member, idx) => {
                const isActive = activeId === member.id;
                const isLocked = lockedId === member.id;
                const isDimmed = Boolean(activeId) && !isActive;

                return (
                  <div
                    key={member.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    className="relative"
                  >
                    <TeamCard
                      member={member}
                      cardIndex={idx}
                      fan={DESKTOP_FAN[idx]}
                      isActive={isActive}
                      isLocked={isLocked}
                      isDimmed={isDimmed}
                      nameRef={(el) => {
                        nameRefs.current[member.id] = el;
                      }}
                      onHoverStart={() => {
                        if (!lockedId) setHoveredId(member.id);
                      }}
                      onHoverEnd={() => {
                        if (!lockedId) setHoveredId(null);
                      }}
                      onSelect={() => handleCardSelect(member.id)}
                    />
                  </div>
                );
              })}
            </div>

            {/* Mobile Tap-Friendly Cards (< md) */}
            <div className="grid grid-cols-2 gap-3.5 w-full md:hidden relative z-20">
              {TEAM_PROFILES.map((member, idx) => {
                const isActive = activeId === member.id;
                const isLocked = lockedId === member.id;
                const isDimmed = Boolean(activeId) && !isActive;
                const isLastOdd =
                  TEAM_PROFILES.length % 2 === 1 &&
                  idx === TEAM_PROFILES.length - 1;

                return (
                  <div
                    key={member.id}
                    className={
                      isLastOdd
                        ? "col-span-2 mx-auto w-[calc(50%-0.4375rem)]"
                        : undefined
                    }
                  >
                    <TeamCard
                      member={member}
                      cardIndex={idx}
                      fan={MOBILE_FAN[idx]}
                      isActive={isActive}
                      isLocked={isLocked}
                      isDimmed={isDimmed}
                      onHoverStart={() => {}}
                      onHoverEnd={() => {}}
                      onSelect={() => handleCardSelect(member.id)}
                    />
                  </div>
                );
              })}
            </div>

            {/* C. LARGE FOREGROUND MASCOT + FLANKING BRAND MESSAGING */}
            <div
              ref={mascotWrapRef}
              className="relative z-30 mt-6 md:-mt-14 lg:-mt-20 flex w-full items-end justify-center pointer-events-none"
            >
              {/* Left Brand Message */}
              <div
                ref={leftTaglineRef}
                className="hidden md:block mb-12 lg:mb-16 mr-2 lg:mr-3 xl:mr-5 text-right min-w-0"
              >
                <p className="font-mono text-xs lg:text-sm font-medium tracking-[0.18em] text-white/90">
                  {TEAM_SECTION_CONFIG.leftTaglineTop}
                </p>
                <motion.p
                  animate={
                    reducedMotion
                      ? undefined
                      : {
                          y: [0, -4, 0],
                          textShadow: [
                            "0 0 12px rgba(244,119,54,0.2)",
                            "0 0 28px rgba(244,119,54,0.55)",
                            "0 0 12px rgba(244,119,54,0.2)",
                          ],
                        }
                  }
                  transition={{
                    duration: 3.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="mt-1 font-[family-name:var(--font-display)] text-xl lg:text-2xl xl:text-3xl font-bold leading-tight tracking-tight text-[#F47736]"
                >
                  {TEAM_SECTION_CONFIG.leftTaglineBottom}
                </motion.p>
              </div>

              {/* Large Central Mascot */}
              <TeamMascot
                activeCardIndex={activeIndex >= 0 ? activeIndex : null}
                assetSrc={TEAM_SECTION_CONFIG.mascotAssetPath}
                className="shrink-0 w-[280px] sm:w-[340px] md:w-[360px] lg:w-[400px] xl:w-[460px]"
              />

              {/* Right Brand Message */}
              <div
                ref={rightTaglineRef}
                className="hidden md:block mb-12 lg:mb-16 ml-2 lg:ml-3 xl:ml-5 text-left min-w-0"
              >
                <p className="font-mono text-xs lg:text-sm font-medium tracking-[0.18em] text-white/90">
                  {TEAM_SECTION_CONFIG.rightTaglineTop}
                </p>
                <motion.p
                  animate={
                    reducedMotion
                      ? undefined
                      : {
                          y: [0, -4, 0],
                          textShadow: [
                            "0 0 12px rgba(244,119,54,0.2)",
                            "0 0 32px rgba(244,119,54,0.65)",
                            "0 0 12px rgba(244,119,54,0.2)",
                          ],
                        }
                  }
                  transition={{
                    duration: 3.6,
                    delay: 0.9,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="mt-1 font-[family-name:var(--font-display)] text-2xl lg:text-3xl xl:text-4xl font-bold leading-tight tracking-tight text-[#F47736]"
                >
                  {TEAM_SECTION_CONFIG.rightTaglineBottom}
                </motion.p>
              </div>
            </div>

            {/* Mobile Brand Messaging */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-center md:hidden">
              <div>
                <p className="font-mono text-xs font-medium tracking-[0.2em] text-white/90">
                  {TEAM_SECTION_CONFIG.leftTaglineTop}
                </p>
                <p className="mt-0.5 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold leading-none tracking-tight text-[#F47736]">
                  {TEAM_SECTION_CONFIG.leftTaglineBottom}
                </p>
              </div>
              <div>
                <p className="font-mono text-xs font-medium tracking-[0.2em] text-white/90">
                  {TEAM_SECTION_CONFIG.rightTaglineTop}
                </p>
                <p className="mt-0.5 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-bold leading-none tracking-tight text-[#F47736]">
                  {TEAM_SECTION_CONFIG.rightTaglineBottom}
                </p>
              </div>
            </div>
          </div>

          {/* D. RIGHT-SIDE EXPANDED PROFILE PANEL (Desktop only; Mobile/Tablet opens as foreground popup) */}
          <div className="hidden lg:block relative z-40 w-full lg:pt-10">
            <AnimatePresence mode="wait">
              {activeMember ? (
                <TeamProfilePanel
                  panelRef={panelRef}
                  member={activeMember}
                  isLocked={Boolean(lockedId)}
                  onClose={handlePanelClose}
                />
              ) : (
                <motion.div
                  key="panel-idle-hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col justify-center rounded-2xl border border-white/10 bg-[#14110F]/60 p-6 text-left backdrop-blur-md min-h-[220px]"
                >
                  <span className="font-mono caption-3 uppercase tracking-widest text-[#F47736]">
                    Member Spotlight
                  </span>
                  <p className="title-3 mt-2 text-white/90">
                    Hover or click any team card to inspect their profile.
                  </p>
                  <p className="body-6 mt-2 text-white/55">
                    Click a card to pin its details open while exploring the
                    team.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* MOBILE & TABLET FOREGROUND PROFILE POPUP (< lg) */}
      <AnimatePresence>
        {activeMember && (
          <motion.div
            key={`mobile-modal-${activeMember.id}`}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeMember.name} profile details`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={handlePanelClose}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md lg:hidden"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm max-h-[90vh] overflow-y-auto rounded-2xl"
            >
              <TeamProfilePanel
                member={activeMember}
                isLocked={Boolean(lockedId)}
                onClose={handlePanelClose}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
