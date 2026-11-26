"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const PARTICLES = [
  { id: 1, left: "44%", delay: 0.0, duration: 3.4, size: 3 },
  { id: 2, left: "48%", delay: 0.6, duration: 3.8, size: 4 },
  { id: 3, left: "51%", delay: 1.2, duration: 3.2, size: 2.5 },
  { id: 4, left: "55%", delay: 0.3, duration: 4.0, size: 3.5 },
  { id: 5, left: "46%", delay: 1.7, duration: 3.6, size: 2 },
  { id: 6, left: "53%", delay: 2.1, duration: 3.5, size: 3 },
  { id: 7, left: "49%", delay: 0.9, duration: 4.2, size: 2.5 },
  { id: 8, left: "57%", delay: 1.5, duration: 3.7, size: 2 },
  { id: 9, left: "42%", delay: 2.4, duration: 3.9, size: 2.5 },
  { id: 10, left: "52%", delay: 0.4, duration: 3.3, size: 3 },
];

/**
 * Architectural frame lines, volumetric floor light rays,
 * and subtle rising orange particles around the 3D platform.
 */
export function ContactLighting() {
  const reducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle architectural chamfered frame lines matching the reference */}
      <svg
        viewBox="0 0 1200 860"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-20"
      >
        <path
          d="M 48 64 L 136 190 L 136 620 L 420 820 M 1152 64 L 1064 190 L 1064 620 L 780 820"
          stroke="#FFFFFF"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
      </svg>

      {/* Upward golden-orange ambient cone from the platform */}
      <div
        className="absolute left-1/2 bottom-28 h-[360px] w-[520px] -translate-x-1/2"
        style={{
          background:
            "radial-gradient(ellipse at 50% 82%, rgba(244, 119, 54, 0.34) 0%, rgba(244, 119, 54, 0.1) 42%, rgba(17, 17, 17, 0) 74%)",
        }}
      />

      {/* Volumetric orange floor light rays spreading left and right */}
      <svg
        viewBox="0 0 1200 320"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-64 w-full opacity-85"
      >
        <defs>
          <linearGradient id="ray-left" x1="50%" y1="30%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F47736" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#F47736" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#F47736" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ray-right" x1="50%" y1="30%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F47736" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#F47736" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#F47736" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Left floor rays */}
        <polygon points="560,210 60,320 220,320" fill="url(#ray-left)" />
        <polygon points="555,195 0,245 40,310" fill="url(#ray-left)" opacity="0.6" />
        <polygon points="570,225 250,320 380,320" fill="url(#ray-left)" opacity="0.45" />

        {/* Right floor rays */}
        <polygon points="640,210 1140,320 980,320" fill="url(#ray-right)" />
        <polygon points="645,195 1200,245 1160,310" fill="url(#ray-right)" opacity="0.6" />
        <polygon points="630,225 950,320 820,320" fill="url(#ray-right)" opacity="0.45" />
      </svg>

      {/* Subtle rising orange light particles */}
      {!reducedMotion &&
        PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            className="absolute bottom-36 rounded-full bg-[#FFB37A]"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
            }}
            initial={{ opacity: 0, y: 0 }}
            animate={{
              opacity: [0, 0.85, 0],
              y: [-8, -190],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeOut",
            }}
          />
        ))}
    </div>
  );
}
