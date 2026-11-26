"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/motion/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/site";
import { ButtonLink, Text } from "@/components/ui";
import { WebBackdrop } from "@/components/web";
import { ReplayIntroButton } from "@/components/sections/logo-reveal";

function SocialIcon({ id }: { id: "instagram" | "linkedin" | "youtube" }) {
  if (id === "instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }
  if (id === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6Z" />
    </svg>
  );
}

/**
 * Phase 03 — Cinematic Dark Homepage Hero.
 * Two-column composition with left-edge social/scroll rail, editorial headline,
 * two primary actions, and right-side ADSNAP character integration.
 */
export function HeroSection() {
  const reducedMotion = useReducedMotion();

  const sectionRef = useRef<HTMLElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);
  const labelLineRef = useRef<HTMLSpanElement | null>(null);
  const labelDotRef = useRef<HTMLSpanElement | null>(null);
  const labelTextRef = useRef<HTMLSpanElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const beyondRef = useRef<HTMLSpanElement | null>(null);
  const copyRef = useRef<HTMLParagraphElement | null>(null);
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const characterWrapRef = useRef<HTMLDivElement | null>(null);
  const characterFloatRef = useRef<HTMLDivElement | null>(null);

  // Staggered Hero Entrance synchronized with Phase 02 completion
  useEffect(() => {
    if (!sectionRef.current) return;

    const targets = [
      labelRef.current,
      headlineRef.current,
      copyRef.current,
      ctaRef.current,
      railRef.current,
    ].filter(Boolean);

    const runReveal = () => {
      const ctx = gsap.context(() => {
        const headlineLines = headlineRef.current
          ? Array.from(
              headlineRef.current.querySelectorAll<HTMLElement>(".hero-line")
            )
          : [];

        if (reducedMotion) {
          gsap.set(
            [
              ...targets,
              ...headlineLines,
              labelLineRef.current,
              labelDotRef.current,
              labelTextRef.current,
              characterWrapRef.current,
            ],
            {
              opacity: 1,
              y: 0,
              yPercent: 0,
              x: 0,
              scale: 1,
              scaleX: 1,
            }
          );
          return;
        }

        const tl = gsap.timeline({ defaults: { force3D: true } });

        // Ensure parent headline container is visible so masked line reveals show cleanly
        gsap.set(headlineRef.current, { opacity: 1 });
        gsap.set(labelRef.current, { opacity: 1 });

        tl.fromTo(
          labelLineRef.current,
          { scaleX: 0, opacity: 0 },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.45,
            ease: "power3.out",
            transformOrigin: "left center",
          }
        )
          .fromTo(
            labelDotRef.current,
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(2)" },
            "-=0.25"
          )
          .fromTo(
            labelTextRef.current,
            { opacity: 0, x: -12 },
            { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" },
            "-=0.25"
          )
          .fromTo(
            headlineLines,
            { yPercent: 110, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              duration: 0.78,
              stagger: 0.11,
              ease: "power4.out",
            },
            "-=0.3"
          )
          .fromTo(
            copyRef.current,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" },
            "-=0.45"
          )
          .fromTo(
            ctaRef.current,
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" },
            "-=0.4"
          )
          .fromTo(
            characterWrapRef.current,
            { opacity: 0, y: 28, scale: 0.97 },
            { opacity: 1, y: 0, scale: 1, duration: 0.85, ease: "power3.out" },
            "-=0.65"
          )
          .fromTo(
            railRef.current,
            { opacity: 0, x: -12 },
            { opacity: 1, x: 0, duration: 0.55, ease: "power3.out" },
            "-=0.5"
          );

        // Subtle ambient orange pulse on eyebrow dot and "beyond" highlight
        if (labelDotRef.current) {
          gsap.to(labelDotRef.current, {
            scale: 1.35,
            opacity: 0.7,
            duration: 1.8,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
        }

        if (beyondRef.current) {
          gsap.to(beyondRef.current, {
            textShadow: "0 0 28px rgba(244, 119, 54, 0.55)",
            duration: 2.2,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
        }

        // Gentle continuous ambient float on character
        if (characterFloatRef.current) {
          gsap.to(characterFloatRef.current, {
            y: -10,
            duration: 3.6,
            ease: "sine.inOut",
            yoyo: true,
            repeat: -1,
          });
        }
      }, sectionRef);

      return ctx;
    };

    let activeCtx: gsap.Context | null = null;
    const introOverlay = document.querySelector(
      '[aria-label="ADSNAP PRODUCTIONS opening animation"]'
    );
    const alreadyPlayed =
      typeof window !== "undefined" &&
      window.sessionStorage.getItem("adsnap_intro_played") === "1";

    if (alreadyPlayed || !introOverlay) {
      activeCtx = runReveal();
    } else {
      gsap.set([...targets, characterWrapRef.current], { opacity: 0 });
      const handleIntroComplete = () => {
        activeCtx?.revert();
        activeCtx = runReveal();
      };
      window.addEventListener("adsnap:intro-complete", handleIntroComplete, {
        once: true,
      });
      return () => {
        window.removeEventListener("adsnap:intro-complete", handleIntroComplete);
        activeCtx?.revert();
      };
    }

    return () => {
      activeCtx?.revert();
    };
  }, [reducedMotion]);

  // Subtle desktop cursor parallax for the character
  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !characterWrapRef.current) return;
    if (window.innerWidth < 1024) return;

    const xTo = gsap.quickTo(characterWrapRef.current, "x", {
      duration: 0.8,
      ease: "power3.out",
    });
    const yTo = gsap.quickTo(characterWrapRef.current, "y", {
      duration: 0.8,
      ease: "power3.out",
    });

    const handlePointerMove = (event: PointerEvent) => {
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      xTo(nx * -18);
      yTo(ny * -12);
    };

    const el = sectionRef.current;
    el.addEventListener("pointermove", handlePointerMove);
    return () => {
      el.removeEventListener("pointermove", handlePointerMove);
    };
  }, [reducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      aria-label="ADSNAP PRODUCTIONS Hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#111111] pt-24 pb-16 text-white"
    >
      {/* Subtle orange spiderweb corner texture */}
      <WebBackdrop theme="dark" intensity="subtle" positions={["top-right"]} />

      {/* Left-edge slim social & scroll rail (Desktop) */}
      <aside
        ref={railRef}
        aria-label="Social channels and scroll indicator"
        className="hidden xl:flex fixed left-6 top-1/2 z-20 -translate-y-1/2 flex-col items-center gap-8"
      >
        <ul className="flex flex-col items-center gap-3">
          {SOCIAL_LINKS.map((social) => (
              <li key={social.id}>
                {social.url ? (
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#A0A0A0] transition-colors duration-300 hover:border-[#F47736] hover:text-[#F47736]"
                  >
                    <SocialIcon id={social.id} />
                  </a>
                ) : (
                  <span
                    aria-label={`${social.label} (link pending)`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[#A0A0A0]/60"
                  >
                    <SocialIcon id={social.id} />
                  </span>
                )}
              </li>
          ))}
        </ul>

        <div className="flex flex-col items-center gap-3" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F47736]" />
          <span className="h-10 w-px bg-white/20" />
          <span className="caption-4 tracking-widest text-[#A0A0A0] [writing-mode:vertical-rl] rotate-180">
            Scroll
          </span>
        </div>
      </aside>

      {/* Main Two-Column Composition */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Agency Label, Headline, Copy, CTAs */}
          <div className="lg:col-span-7 max-w-[680px] space-y-6">
            <div ref={labelRef} className="flex items-center gap-3">
              <span
                ref={labelLineRef}
                aria-hidden="true"
                className="h-px w-8 bg-white/30"
              />
              <span
                ref={labelDotRef}
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#F47736]"
              />
              <span ref={labelTextRef} className="inline-block">
                <Text
                  variant="caption-3"
                  as="span"
                  className="font-mono tracking-wider text-[#A0A0A0]"
                >
                  CREATIVE TECHNOLOGY &amp; DIGITAL EXPERIENCES
                </Text>
              </span>
            </div>

            <h1
              ref={headlineRef}
              className="text-4xl font-semibold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl [text-wrap:balance]"
            >
              <span className="block overflow-hidden pb-1">
                <span className="hero-line block">Building digital</span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-line block">
                  experiences{" "}
                  <span ref={beyondRef} className="text-[#F47736]">
                    beyond
                  </span>
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span className="hero-line block">the ordinary.</span>
              </span>
            </h1>

            <p
              ref={copyRef}
              className="body-3 max-w-xl text-[#A0A0A0] [text-wrap:pretty]"
            >
              From websites and applications to creative design and digital
              marketing, we bring technology and creativity together to help
              businesses build their digital presence.
            </p>

            <div
              ref={ctaRef}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <ButtonLink href="/#contact" variant="primary" size="md">
                Start a project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href="/#portfolio" variant="outline-dark" size="md">
                Explore our work
              </ButtonLink>
              <ReplayIntroButton />
            </div>
          </div>

          {/* Right Column: 2K Upscaled ADSNAP Hero Video (Seamless Edge Blend) */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div
              ref={characterWrapRef}
              className="relative w-full max-w-[540px] lg:max-w-none will-change-transform"
            >
              <div
                ref={characterFloatRef}
                className="relative mx-auto w-full flex items-center justify-center will-change-transform"
              >
                {reducedMotion ? (
                  <Image
                    src={SITE_CONFIG.heroReferencePath}
                    alt="ADSNAP PRODUCTIONS creative character"
                    width={1024}
                    height={1536}
                    priority
                    className="h-[440px] sm:h-[540px] lg:h-[640px] w-auto object-contain select-none"
                  />
                ) : (
                  <video
                    src={SITE_CONFIG.heroVideoPath}
                    autoPlay
                    muted
                    playsInline
                    preload="auto"
                    aria-label="ADSNAP PRODUCTIONS 2K hero showcase"
                    className="h-auto w-full object-contain mix-blend-lighten select-none"
                    style={{
                      maskImage:
                        "linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 12%, #000 88%, transparent 100%), radial-gradient(ellipse 88% 88% at 50% 50%, #000 62%, transparent 100%)",
                      WebkitMaskImage:
                        "linear-gradient(to right, transparent 0%, #000 12%, #000 88%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 12%, #000 88%, transparent 100%), radial-gradient(ellipse 88% 88% at 50% 50%, #000 62%, transparent 100%)",
                      maskComposite: "intersect",
                      WebkitMaskComposite: "source-in",
                    }}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
