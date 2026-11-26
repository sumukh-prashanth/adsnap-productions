"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { createPageTransitionVariants } from "@/lib/motion/config";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface PageTransitionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Route-level transition wrapper animating only transform and opacity.
 */
export function PageTransition({ children, className }: PageTransitionProps) {
  const reducedMotion = useReducedMotion();
  const variants = createPageTransitionVariants(reducedMotion);

  return (
    <motion.div
      className={className}
      initial="initial"
      animate="animate"
      exit="exit"
      variants={variants}
    >
      {children}
    </motion.div>
  );
}
