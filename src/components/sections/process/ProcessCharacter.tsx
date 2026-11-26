"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils/cn";

interface ProcessCharacterProps {
  className?: string;
}

/**
 * Restored ADSNAP curly-haired character seated in the glowing black egg/beanbag chair,
 * actively typing on an open silver laptop with smooth continuous idle animation.
 */
export function ProcessCharacter({ className }: ProcessCharacterProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className={cn(
        "relative mx-auto w-full select-none pointer-events-none",
        className
      )}
    >
      {/* Pulsing warm orange ambient glow behind the egg chair */}
      <motion.div
        aria-hidden="true"
        animate={
          reducedMotion
            ? undefined
            : {
                opacity: [0.55, 0.85, 0.55],
                scale: [0.96, 1.04, 0.96],
              }
        }
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-6 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(244,119,54,0.34) 0%, rgba(244,119,54,0.12) 55%, transparent 78%)",
        }}
      />

      {/* Warm orange floor contact reflection */}
      <div
        aria-hidden="true"
        className="absolute inset-x-6 bottom-1 h-14 rounded-full blur-2xl opacity-75"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(244,119,54,0.5) 0%, rgba(244,119,54,0.14) 55%, transparent 80%)",
        }}
      />

      {/* Animated Character + Egg Chair + Laptop */}
      <motion.div
        animate={
          reducedMotion
            ? undefined
            : {
                y: [0, -7, 0],
                scale: [1, 1.012, 1],
                rotateZ: [-0.5, 0.5, -0.5],
              }
        }
        transition={{
          duration: 4.6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{ transformOrigin: "50% 75%" }}
        className="relative z-10 mx-auto w-full"
      >
        <Image
          src="/images/brand/adsnap-process-character.png"
          alt="Curly-haired ADSNAP developer wearing an orange hoodie seated in a black egg chair typing on a laptop with both white sneakers visible"
          width={1024}
          height={1024}
          unoptimized
          className="h-auto w-full object-contain select-none"
        />
      </motion.div>
    </div>
  );
}
