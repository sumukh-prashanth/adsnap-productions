"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { createRevealVariants, MOTION_EASE } from "@/lib/motion/config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils/cn";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Scroll-triggered section/element reveal using IntersectionObserver via Framer Motion.
 * Rises 32px (Spacing-400) and fades in once on the base curve.
 */
export function ScrollReveal({
  children,
  className,
  delay = 0,
}: ScrollRevealProps) {
  const reducedMotion = useReducedMotion();
  const variants = createRevealVariants(reducedMotion);

  return (
    <motion.div
      className={cn(className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={variants}
      transition={{
        duration: reducedMotion ? 0.3 : 0.7,
        delay,
        ease: MOTION_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}
