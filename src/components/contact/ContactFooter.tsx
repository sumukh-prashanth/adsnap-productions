import Link from "next/link";
import { CONTACT_CONFIG } from "@/data/contact";
import { LEGAL_LINKS } from "@/data/site";

/**
 * Minimal direct channel & legal strip at the bottom of the dark Contact stage.
 */
export function ContactFooter() {
  return (
    <div className="relative z-20 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 pb-6 pt-2 text-center">
      <a
        href={`mailto:${CONTACT_CONFIG.email}`}
        className="caption-2 text-[#A0A0A0] transition-colors duration-300 hover:text-[#F47736]"
      >
        {CONTACT_CONFIG.email}
      </a>
      <span aria-hidden="true" className="hidden sm:inline text-white/20">
        /
      </span>
      <a
        href={CONTACT_CONFIG.phoneHref}
        className="caption-2 text-[#A0A0A0] transition-colors duration-300 hover:text-[#F47736]"
      >
        {CONTACT_CONFIG.phoneDisplay}
      </a>
      {LEGAL_LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="caption-4 text-[#A0A0A0]/70 transition-colors duration-300 hover:text-white"
        >
          {link.label}
        </Link>
      ))}
    </div>
  );
}
