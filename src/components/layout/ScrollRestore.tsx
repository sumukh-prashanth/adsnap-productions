"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const STORAGE_PREFIX = "adsnap_scroll:";

/**
 * Restores the user's exact scroll position on browser refresh (Ctrl+R / Ctrl+Shift+R)
 * without interfering with normal route navigation, hash links, or smooth scrolling.
 */
export function ScrollRestore() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const storageKey = `${STORAGE_PREFIX}${pathname}`;

    const navEntry = performance.getEntriesByType(
      "navigation"
    )[0] as PerformanceNavigationTiming | undefined;
    const isReload = navEntry?.type === "reload";

    let restored = false;

    const restoreSavedPosition = () => {
      if (restored || window.location.hash) return;
      const raw = window.sessionStorage.getItem(storageKey);
      if (!raw) return;

      const targetY = Number.parseInt(raw, 10);
      if (!Number.isFinite(targetY) || targetY <= 0) return;

      restored = true;

      const applyScroll = () => {
        window.scrollTo({ top: targetY, behavior: "instant" });
      };

      applyScroll();
      requestAnimationFrame(applyScroll);
      window.setTimeout(applyScroll, 120);
      window.setTimeout(applyScroll, 350);
    };

    if (isReload && !window.location.hash) {
      const introAlreadyPlayed =
        window.sessionStorage.getItem("adsnap_intro_played") === "1";

      if (introAlreadyPlayed) {
        restoreSavedPosition();
      } else {
        window.addEventListener("adsnap:intro-complete", restoreSavedPosition, {
          once: true,
        });
      }
    }

    let rafId = 0;
    const saveScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        window.sessionStorage.setItem(
          storageKey,
          String(Math.round(window.scrollY))
        );
      });
    };

    const saveImmediate = () => {
      window.sessionStorage.setItem(
        storageKey,
        String(Math.round(window.scrollY))
      );
    };

    window.addEventListener("scroll", saveScroll, { passive: true });
    window.addEventListener("pagehide", saveImmediate);
    window.addEventListener("beforeunload", saveImmediate);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", saveScroll);
      window.removeEventListener("pagehide", saveImmediate);
      window.removeEventListener("beforeunload", saveImmediate);
      window.removeEventListener("adsnap:intro-complete", restoreSavedPosition);
    };
  }, [pathname]);

  return null;
}
