"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { ContactChannel, ContactChannelId } from "@/data/contact";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION_EASE } from "@/lib/motion/config";
import { cn } from "@/lib/utils/cn";

interface FloatingContactIconProps {
  channel: ContactChannel;
  onUnconfiguredClick?: (channel: ContactChannel) => void;
  variant?: "floating" | "grid";
}

function ContactGlyph({ id }: { id: ContactChannelId }) {
  if (id === "email") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-8 w-8 text-white"
        aria-hidden="true"
      >
        <path d="M3 5.5A2.5 2.5 0 0 1 5.5 3h13A2.5 2.5 0 0 1 21 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5v-13Zm2.2.5 6.8 4.8L18.8 6H5.2Zm13.8 2.1-6.4 4.5a1 1 0 0 1-1.2 0L5 8.1v10.4c0 .28.22.5.5.5h13a.5.5 0 0 0 .5-.5V8.1Z" />
      </svg>
    );
  }

  if (id === "whatsapp") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-8 w-8 text-white"
        aria-hidden="true"
      >
        <path d="M12.04 2a9.93 9.93 0 0 0-8.48 15.12L2 22l5.02-1.52A9.93 9.93 0 1 0 12.04 2Zm0 18.14a8.18 8.18 0 0 1-4.18-1.15l-.3-.18-2.98.9.92-2.9-.2-.31a8.2 8.2 0 1 1 6.74 3.64Zm4.5-6.13c-.25-.12-1.46-.72-1.68-.8-.23-.08-.39-.12-.56.12-.17.25-.64.8-.79.97-.14.17-.29.19-.54.06-.25-.12-1.04-.38-1.99-1.22-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.1-.5.12-.11.25-.29.38-.44.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.41-.56-.42h-.48c-.17 0-.44.06-.66.31-.23.25-.87.85-.87 2.08 0 1.22.89 2.41 1.02 2.57.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.46-.6 1.67-1.17.2-.58.2-1.08.14-1.18-.06-.1-.23-.17-.48-.29Z" />
      </svg>
    );
  }

  if (id === "phone") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-8 w-8 text-white"
        aria-hidden="true"
      >
        <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2Z" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-8 w-8 text-white"
      aria-hidden="true"
    >
      <rect width="18" height="18" x="3" y="3" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

/**
 * Interactive 3D Floating Contact Tile with glossy dark surface,
 * orange illuminated edges, hover label reveal, and direct action click.
 */
export function FloatingContactIcon({
  channel,
  onUnconfiguredClick,
  variant = "floating",
}: FloatingContactIconProps) {
  const [hovered, setHovered] = useState(false);
  const reducedMotion = useReducedMotion();

  const tileContent = (
    <motion.div
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      animate={
        reducedMotion
          ? undefined
          : {
              y: hovered ? -6 : [0, -7, 0],
              scale: hovered ? 1.08 : 1,
              rotateX: hovered ? 0 : channel.tilt.rotateX,
              rotateY: hovered ? 0 : channel.tilt.rotateY,
              rotateZ: hovered ? 0 : channel.tilt.rotateZ,
            }
      }
      transition={
        hovered
          ? { duration: 0.3, ease: MOTION_EASE }
          : {
              y: {
                duration: 3.4,
                delay: channel.floatDelay,
                repeat: Infinity,
                ease: "easeInOut",
              },
              default: { duration: 0.4, ease: MOTION_EASE },
            }
      }
      whileTap={{ scale: 0.96 }}
      style={{ transformStyle: "preserve-3d" }}
      className={cn(
        "relative flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-2xl",
        "border transition-colors duration-300",
        hovered
          ? "border-[#F47736] bg-[#291B12]"
          : "border-[#F47736]/60 bg-[#1B140F]"
      )}
    >
      {/* Subtle 3D glossy top-edge highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-2 top-1 h-1/3 rounded-t-xl bg-gradient-to-b from-white/15 to-transparent"
      />

      {/* Orange ambient edge glow */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute -inset-0.5 rounded-2xl transition-opacity duration-300",
          hovered ? "opacity-100" : "opacity-60"
        )}
        style={{
          boxShadow: hovered
            ? "0 0 28px rgba(244, 119, 54, 0.55), 0 18px 34px rgba(0, 0, 0, 0.75)"
            : "0 0 16px rgba(244, 119, 54, 0.25), 0 14px 28px rgba(0, 0, 0, 0.65)",
        }}
      />

      <div className="relative z-10">
        <ContactGlyph id={channel.id} />
      </div>

      {/* Desktop Hover Label Pill */}
      {variant === "floating" && (
        <span
          className={cn(
            "pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap",
            "rounded-full border border-[#F47736]/40 bg-[#111111]/95 px-3 py-1 caption-4 text-white",
            "transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
            hovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1.5"
          )}
        >
          {channel.hoverLabel}
        </span>
      )}
    </motion.div>
  );

  const wrapperClass = cn(
    "group relative flex flex-col items-center gap-2 focus-visible:outline-none rounded-2xl",
    variant === "floating" &&
      "md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2",
    variant === "floating" && channel.positionClass
  );

  if (!channel.href) {
    return (
      <button
        type="button"
        onClick={() => onUnconfiguredClick?.(channel)}
        aria-label={channel.hoverLabel}
        className={cn(wrapperClass, "cursor-pointer")}
      >
        {tileContent}
        {variant === "grid" && (
          <span className="caption-4 text-white/90">{channel.hoverLabel}</span>
        )}
      </button>
    );
  }

  return (
    <a
      href={channel.href}
      target={channel.external ? "_blank" : undefined}
      rel={channel.external ? "noopener noreferrer" : undefined}
      aria-label={`${channel.hoverLabel}: ${channel.displayValue}`}
      className={wrapperClass}
    >
      {tileContent}
      {variant === "grid" && (
        <span className="caption-4 text-white/90">{channel.hoverLabel}</span>
      )}
    </a>
  );
}
