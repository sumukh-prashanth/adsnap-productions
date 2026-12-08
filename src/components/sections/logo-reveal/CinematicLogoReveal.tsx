"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { RotateCcw } from "lucide-react";
import { gsap } from "@/lib/motion/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SITE_CONFIG } from "@/data/site";
import type { LogoRevealProps } from "./types";

const SESSION_KEY = "adsnap_intro_played";
const REPLAY_EVENT = "adsnap:replay-intro";

function subscribeHydration() {
  return () => {};
}

function useIsClient(): boolean {
  return useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false
  );
}

/**
 * Triggers a replay of the Phase 02 cinematic logo reveal.
 */
export function triggerLogoRevealReplay(): void {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(SESSION_KEY);
  window.dispatchEvent(new CustomEvent(REPLAY_EVENT));
}

/**
 * Phase 02 — Cinematic Logo Entry Animation.
 * Plays the 2K upscaled ADSNAP PRODUCTIONS opening video at full native quality
 * once per browser session, with smooth fade transition into the Hero.
 */
export function CinematicLogoReveal({ onComplete }: LogoRevealProps) {
  const isClient = useIsClient();
  const reducedMotion = useReducedMotion();

  const [dismissed, setDismissed] = useState(false);
  const [replayNonce, setReplayNonce] = useState(0);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isExitingRef = useRef(false);
  const hasStartedPlayingRef = useRef(false);
  const stallTimerRef = useRef<number | undefined>(undefined);

  const alreadyPlayed =
    isClient &&
    replayNonce === 0 &&
    window.sessionStorage.getItem(SESSION_KEY) === "1";

  const isVisible = isClient && !alreadyPlayed && !dismissed;

  useEffect(() => {
    const handleReplay = () => {
      isExitingRef.current = false;
      setDismissed(false);
      setReplayNonce((n) => n + 1);
    };
    window.addEventListener(REPLAY_EVENT, handleReplay);
    return () => window.removeEventListener(REPLAY_EVENT, handleReplay);
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isVisible]);

  const completeAndDismiss = () => {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(SESSION_KEY, "1");
      window.dispatchEvent(new CustomEvent("adsnap:intro-complete"));
    }
    setDismissed(true);
    onComplete?.();
  };

  const handleExit = () => {
    if (isExitingRef.current) return;
    isExitingRef.current = true;

    if (!stageRef.current) {
      completeAndDismiss();
      return;
    }

    gsap.to(stageRef.current, {
      opacity: 0,
      duration: 0.6,
      ease: "power2.inOut",
      onComplete: completeAndDismiss,
    });
  };

  const attemptPlay = (video: HTMLVideoElement) => {
    video.defaultMuted = true;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch((err: unknown) => {
        // Ignore AbortError from rapid mount/seek; only exit on hard playback block
        if (err instanceof DOMException && err.name === "AbortError") return;
        handleExit();
      });
    }
  };

  useEffect(() => {
    if (!isVisible || !stageRef.current) return;
    isExitingRef.current = false;
    hasStartedPlayingRef.current = false;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stageRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: "power2.out" }
      );

      if (reducedMotion) {
        gsap.to(stageRef.current, {
          opacity: 0,
          duration: 0.45,
          delay: 1.2,
          ease: "power2.inOut",
          onComplete: completeAndDismiss,
        });
      }
    }, stageRef);

    const video = videoRef.current;

    if (!reducedMotion && video) {
      video.defaultMuted = true;
      video.muted = true;

      if (replayNonce > 0 && video.readyState >= 1) {
        video.currentTime = 0;
      }

      if (video.readyState >= 2) {
        attemptPlay(video);
      }

      // If video fails to start playing within 5s, exit smoothly instead of hanging on black
      stallTimerRef.current = window.setTimeout(() => {
        if (!hasStartedPlayingRef.current) {
          handleExit();
        }
      }, 5000);
    }

    return () => {
      if (stallTimerRef.current !== undefined) {
        window.clearTimeout(stallTimerRef.current);
        stallTimerRef.current = undefined;
      }
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isVisible, replayNonce, reducedMotion]);

  if (!isVisible) return null;

  return (
    <div
      ref={stageRef}
      role="region"
      aria-label="ADSNAP PRODUCTIONS opening animation"
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#000000] will-change-[opacity]"
    >
      {reducedMotion ? (
        <div className="relative flex h-[86vh] max-h-[780px] w-auto items-center justify-center">
          <Image
            src={SITE_CONFIG.heroReferencePath}
            alt="ADSNAP PRODUCTIONS"
            width={1024}
            height={1536}
            priority
            className="h-full w-auto object-contain select-none"
          />
        </div>
      ) : (
        <video
          ref={videoRef}
          src={SITE_CONFIG.introVideoPath}
          autoPlay
          muted
          playsInline
          preload="auto"
          onCanPlay={(e) => attemptPlay(e.currentTarget)}
          onPlaying={() => {
            hasStartedPlayingRef.current = true;
            if (stallTimerRef.current !== undefined) {
              window.clearTimeout(stallTimerRef.current);
              stallTimerRef.current = undefined;
            }
          }}
          onEnded={handleExit}
          onError={handleExit}
          className="h-full w-full object-contain select-none"
        />
      )}

      <button
        type="button"
        onClick={handleExit}
        aria-label="Skip opening animation"
        className="caption-4 fixed right-5 bottom-5 z-30 rounded-lg border border-white/20 bg-black/70 px-3 py-2 text-white/80 backdrop-blur-sm transition-colors duration-300 hover:border-[#F47736] hover:text-white cursor-pointer"
      >
        Skip intro
      </button>
    </div>
  );
}

/**
 * Helper button for replaying the Phase 02 intro sequence.
 */
export function ReplayIntroButton() {
  return (
    <button
      type="button"
      onClick={triggerLogoRevealReplay}
      className="button-sm inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-2 text-[#A0A0A0] transition-colors duration-300 hover:border-[#F47736] hover:text-white cursor-pointer"
    >
      <RotateCcw className="h-4 w-4" aria-hidden="true" />
      Replay intro
    </button>
  );
}
