import type { Transition, Variants } from "framer-motion";

/**
 * ADSNAP PRODUCTIONS — Motion Configuration (SKILL.md B7)
 * Weighted, decelerating motion using cubic-bezier(0.22, 1, 0.36, 1).
 * Animates only transform and opacity.
 */

export const MOTION_EASE = [0.22, 1, 0.36, 1] as const;

export const MOTION_DURATIONS = {
  hover: 0.3,
  base: 0.5,
  reveal: 0.7,
  menuMaxTotal: 0.4,
} as const;

export const MOTION_DISTANCES = {
  revealY: 32, // Spacing-400 (32px)
  menuItemY: 24, // Spacing-300 (24px)
} as const;

export const BASE_TRANSITION: Transition = {
  duration: MOTION_DURATIONS.base,
  ease: MOTION_EASE,
};

export const REVEAL_TRANSITION: Transition = {
  duration: MOTION_DURATIONS.reveal,
  ease: MOTION_EASE,
};

export function createRevealVariants(reducedMotion: boolean): Variants {
  return {
    hidden: reducedMotion
      ? { opacity: 0 }
      : { opacity: 0, y: MOTION_DISTANCES.revealY },
    visible: {
      opacity: 1,
      y: 0,
      transition: REVEAL_TRANSITION,
    },
  };
}

export function createPageTransitionVariants(reducedMotion: boolean): Variants {
  return {
    initial: reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 },
    animate: {
      opacity: 1,
      y: 0,
      transition: BASE_TRANSITION,
    },
    exit: reducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 },
  };
}

export function createMenuItemVariants(reducedMotion: boolean): Variants {
  return {
    hidden: reducedMotion
      ? { opacity: 0 }
      : { opacity: 0, y: MOTION_DISTANCES.menuItemY },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: MOTION_DURATIONS.base,
        ease: MOTION_EASE,
        delay: Math.min(index * 0.06, MOTION_DURATIONS.menuMaxTotal),
      },
    }),
  };
}
