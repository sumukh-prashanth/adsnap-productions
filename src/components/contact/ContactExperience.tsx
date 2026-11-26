"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/motion/gsap";
import { CONTACT_CHANNELS, type ContactChannel } from "@/data/contact";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ContactNavigation } from "./ContactNavigation";
import { ContactHero } from "./ContactHero";
import { ContactLighting } from "./ContactLighting";
import { ContactPlatform3D } from "./ContactPlatform3D";
import { FloatingContactIcon } from "./FloatingContactIcon";
import { ContactFooter } from "./ContactFooter";

interface ContactExperienceProps {
  /** When true, embeds seamlessly inside the single-page scroll without duplicate navigation/footer. */
  embedded?: boolean;
}

/**
 * Full Cinematic 3D Contact Us Experience.
 */
export function ContactExperience({ embedded = false }: ContactExperienceProps) {
  const reducedMotion = useReducedMotion();
  const [notice, setNotice] = useState<string | null>(null);

  const frameRef = useRef<HTMLDivElement | null>(null);
  const navWrapRef = useRef<HTMLDivElement | null>(null);
  const heroWrapRef = useRef<HTMLDivElement | null>(null);
  const platformWrapRef = useRef<HTMLDivElement | null>(null);
  const iconsWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!frameRef.current) return;

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.fromTo(
          frameRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.35, ease: "power2.out" }
        );
        return;
      }

      const tl = gsap.timeline({ defaults: { force3D: true } });

      tl.fromTo(
        frameRef.current,
        { opacity: 0, scale: 0.985 },
        { opacity: 1, scale: 1, duration: 0.65, ease: "power3.out" }
      )
        .fromTo(
          navWrapRef.current,
          { opacity: 0, y: -10 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
          "-=0.4"
        )
        .fromTo(
          heroWrapRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.65, ease: "power3.out" },
          "-=0.3"
        )
        .fromTo(
          platformWrapRef.current,
          { opacity: 0, y: 28, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: "power3.out" },
          "-=0.35"
        )
        .fromTo(
          iconsWrapRef.current,
          { opacity: 0, y: 36, scale: 0.85 },
          { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: "power3.out" },
          "-=0.5"
        );
    }, frameRef);

    return () => {
      ctx.revert();
    };
  }, [reducedMotion]);

  const handleUnconfigured = (channel: ContactChannel) => {
    setNotice(
      `${channel.hoverLabel} URL is not configured yet. Reach us via Email, WhatsApp, or Phone.`
    );
  };

  return (
    <section
      id={embedded ? "contact" : undefined}
      aria-label="Contact ADSNAP PRODUCTIONS"
      className="w-full bg-[#111111]"
    >
      <div
        ref={frameRef}
        className={`relative mx-auto flex w-full flex-col justify-between overflow-hidden bg-[#111111] ${
          embedded ? "min-h-[820px] py-20" : "min-h-screen"
        }`}
      >
        <ContactLighting />

        {!embedded && (
          <div ref={navWrapRef}>
            <ContactNavigation />
          </div>
        )}

        <div
          className={`relative z-20 flex flex-1 flex-col items-center justify-between gap-8 ${
            embedded ? "pt-4" : "pt-10 sm:pt-14"
          }`}
        >
          <div ref={heroWrapRef} className="w-full">
            <ContactHero />
          </div>

          {/* Inline calm notice when unconfigured Instagram is clicked */}
          {notice && (
            <div
              role="status"
              className="relative z-30 mx-4 rounded-xl border border-[#F47736]/40 bg-[#1A1613] px-4 py-2 caption-2 text-white/90"
            >
              {notice}
            </div>
          )}

          {/* 3D Interactive Stage: Platform + 4 Floating Contact Icons */}
          <div className="relative flex w-full max-w-2xl flex-col items-center justify-end pt-4 md:h-[380px] md:pt-0">
            {/* Desktop Floating 3D Icons */}
            <div
              ref={iconsWrapRef}
              className="hidden md:block md:absolute md:inset-0 md:z-30"
              style={{ perspective: "1000px" }}
            >
              {CONTACT_CHANNELS.map((channel) => (
                <FloatingContactIcon
                  key={channel.id}
                  channel={channel}
                  variant="floating"
                  onUnconfiguredClick={handleUnconfigured}
                />
              ))}
            </div>

            {/* Mobile 2x2 Tap-Friendly Grid */}
            <div className="relative z-30 mb-4 grid grid-cols-2 gap-6 px-4 md:hidden">
              {CONTACT_CHANNELS.map((channel) => (
                <FloatingContactIcon
                  key={channel.id}
                  channel={channel}
                  variant="grid"
                  onUnconfiguredClick={handleUnconfigured}
                />
              ))}
            </div>

            {/* Central 3D Glowing Cube Platform */}
            <div ref={platformWrapRef} className="relative z-20">
              <ContactPlatform3D />
            </div>
          </div>
        </div>

        {!embedded && <ContactFooter />}
      </div>
    </section>
  );
}
