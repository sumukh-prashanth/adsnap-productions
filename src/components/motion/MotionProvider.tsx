"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { MOTION_EASE } from "@/lib/motion/config";

interface MotionProviderProps {
  children: ReactNode;
}

/**
 * Global Framer Motion configuration wrapper.
 * Automatically honors OS-level reduced-motion settings.
 */
export function MotionProvider({ children }: MotionProviderProps) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.5, ease: MOTION_EASE }}
    >
      {children}
    </MotionConfig>
  );
}
