"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Layers, X } from "lucide-react";
import type { TeamMemberProfile } from "@/data/team";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { MOTION_EASE } from "@/lib/motion/config";
import { cn } from "@/lib/utils/cn";

interface TeamProfilePanelProps {
  member: TeamMemberProfile;
  isLocked: boolean;
  onClose: () => void;
  panelRef?: React.Ref<HTMLElement>;
  className?: string;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function SocialGlyph({
  type,
}: {
  type: "github" | "linkedin" | "instagram";
}) {
  if (type === "github") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65S8.93 17.38 9 18v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    );
  }
  if (type === "linkedin") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

/**
 * Right-Side Expanded Team Profile Panel matching IMAGE 1:
 * Dark glass surface, glowing orange border, orange close icon,
 * large portrait, role pill, bio, skills, and social links.
 */
export function TeamProfilePanel({
  member,
  isLocked,
  onClose,
  panelRef,
  className,
}: TeamProfilePanelProps) {
  const reducedMotion = useReducedMotion();
  const initials = getInitials(member.name);
  const portraitSrc =
    member.portraitActive ?? member.portraitDefault ?? member.portrait ?? null;

  const socialLinks = [
    ...(member.github
      ? [{ id: "github" as const, label: "GitHub", href: member.github }]
      : []),
    { id: "linkedin" as const, label: "LinkedIn", href: member.linkedin ?? null },
    { id: "instagram" as const, label: "Instagram", href: member.instagram ?? null },
  ];

  return (
    <motion.aside
      ref={panelRef}
      key={member.id}
      aria-label={`${member.name} profile details`}
      initial={
        reducedMotion ? { opacity: 0 } : { opacity: 0, x: 22, scale: 0.96 }
      }
      animate={
        reducedMotion ? { opacity: 1 } : { opacity: 1, x: 0, scale: 1 }
      }
      exit={
        reducedMotion ? { opacity: 0 } : { opacity: 0, x: 16, scale: 0.97 }
      }
      transition={{ duration: 0.34, ease: MOTION_EASE }}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-[#F47736]/80 bg-[#14110F]/95 p-5 backdrop-blur-xl",
        "shadow-[0_24px_64px_rgba(0,0,0,0.85),0_0_40px_rgba(244,119,54,0.24)]",
        className
      )}
    >
      {/* Orange Close Icon (Top Right, matching IMAGE 1) */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-widest text-[#F47736]">
          {member.index} {isLocked ? "• PINNED" : "• PREVIEW"}
        </span>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close profile details"
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#F47736] transition-colors duration-200 hover:bg-[#F47736]/15 hover:text-white cursor-pointer"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Large Member Portrait */}
      <div className="relative mb-4 aspect-[4/4.2] w-full overflow-hidden rounded-xl border border-[#F47736]/35 bg-black">
        {portraitSrc ? (
          <Image
            src={portraitSrc}
            alt={member.name}
            fill
            unoptimized
            sizes="320px"
            className="object-cover object-top"
          />
        ) : (
          <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-b from-[#7B300C] via-[#3A1909] to-[#140E0B]">
            <span className="font-mono text-4xl font-semibold tracking-widest text-white/80 select-none">
              {initials}
            </span>
          </div>
        )}
      </div>

      {/* Name & Orange Role Pill */}
      <div className="space-y-2.5">
        <h3 className="heading-5 text-white">{member.name}</h3>

        <div className="inline-flex items-center gap-2 rounded-full border border-[#F47736]/75 bg-[#2A170D]/90 px-3.5 py-1">
          <Layers className="h-3.5 w-3.5 text-[#F47736]" aria-hidden="true" />
          <span className="caption-4 text-white/95">{member.role}</span>
        </div>

        <p className="body-6 pt-1 text-white/75">
          {member.shortBio ??
            "Profile introduction pending — configurable in src/data/team.ts."}
        </p>
      </div>

      {/* Skills */}
      <div className="mt-4 border-t border-white/10 pt-4">
        <span className="caption-3 block font-semibold text-white">Skills</span>
        {member.skills && member.skills.length > 0 ? (
          <div className="mt-2.5 flex flex-wrap gap-2">
            {member.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-white/20 bg-white/[0.04] px-3 py-1 caption-4 text-white/90"
              >
                {skill}
              </span>
            ))}
          </div>
        ) : (
          <p className="mt-1.5 caption-5 text-white/45">
            Skills pending — editable per member.
          </p>
        )}
      </div>

      {/* LinkedIn & Instagram Social Links */}
      <div className="mt-4 flex items-center gap-2.5 border-t border-white/10 pt-4">
        {socialLinks.map((social) =>
          social.href ? (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} on ${social.label}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/[0.04] text-white/85 transition-colors duration-200 hover:border-[#F47736] hover:text-[#F47736]"
            >
              <SocialGlyph type={social.id} />
            </a>
          ) : (
            <button
              key={social.id}
              type="button"
              aria-disabled="true"
              title={`${social.label} URL pending`}
              aria-label={`${member.name} ${social.label} (link pending)`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-white/55 transition-colors duration-200 hover:border-[#F47736]/60 hover:text-white/85"
            >
              <SocialGlyph type={social.id} />
            </button>
          )
        )}
      </div>
    </motion.aside>
  );
}
