"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { CONTACT_CONFIG, CONTACT_NAV_LINKS } from "@/data/contact";
import { createMenuItemVariants, MOTION_EASE } from "@/lib/motion/config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils/cn";

/**
 * Contact Page Navigation Bar matching the reference composition:
 * Left: Official ADSNAP logo | Center: 5 links with Contact Us active underline | Right: "Book a short call"
 */
export function ContactNavigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const reducedMotion = useReducedMotion();
  const menuItemVariants = createMenuItemVariants(reducedMotion);

  return (
    <header className="relative z-30 w-full px-5 pt-5 sm:px-8 sm:pt-7 lg:px-12">
      <nav
        aria-label="Contact page navigation"
        className="flex items-center justify-between gap-4"
      >
        {/* Left: Official ADSNAP PRODUCTIONS logo */}
        <Link
          href="/"
          aria-label="ADSNAP PRODUCTIONS Home"
          className="inline-flex items-center rounded-xl border border-[#F47736]/45 bg-[#15120F] px-3 py-1.5 transition-colors duration-300 hover:border-[#F47736]"
        >
          <BrandLogo size="sm" priority />
        </Link>

        {/* Center: Navigation Links */}
        <ul className="hidden md:flex items-center gap-6 lg:gap-8">
          {CONTACT_NAV_LINKS.map((item) => {
            const isActive = "active" in item && item.active;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "title-4 relative inline-block py-2 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    isActive
                      ? "text-white"
                      : "text-[#A0A0A0] hover:text-white"
                  )}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#F47736]"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right: Orange CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={CONTACT_CONFIG.bookingHref}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#F47736] px-5 py-2.5 button-sm text-white transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#E06626] active:scale-[0.98]"
          >
            {CONTACT_CONFIG.bookingLabel}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="contact-mobile-nav"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-white transition-colors duration-300 hover:border-[#F47736] cursor-pointer"
          >
            <div className="relative h-4 w-5">
              <span
                className={cn(
                  "absolute left-0 block h-0.5 w-5 rounded-full bg-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  mobileOpen ? "top-1.5 rotate-45" : "top-0.5 rotate-0"
                )}
              />
              <span
                className={cn(
                  "absolute left-0 block h-0.5 w-5 rounded-full bg-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  mobileOpen ? "top-1.5 -rotate-45" : "top-3 rotate-0"
                )}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="contact-mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: MOTION_EASE }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#111111]/95 px-6 pt-24 pb-8 backdrop-blur-xl md:hidden"
          >
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="absolute right-6 top-6 rounded-xl border border-white/15 px-3 py-2 caption-4 text-white"
            >
              Close
            </button>

            <ul className="flex flex-col gap-2">
              {CONTACT_NAV_LINKS.map((item, idx) => {
                const isActive = "active" in item && item.active;
                return (
                  <motion.li
                    key={item.href}
                    custom={idx}
                    initial="hidden"
                    animate="visible"
                    variants={menuItemVariants}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "heading-4 flex items-center justify-between rounded-xl px-4 py-3 transition-colors duration-300",
                        isActive
                          ? "bg-white/10 text-white"
                          : "text-[#A0A0A0] hover:text-white"
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-2 w-2 rounded-full bg-[#F47736]" />
                      )}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>

            <a
              href={CONTACT_CONFIG.bookingHref}
              className="button-md inline-flex w-full items-center justify-center rounded-full bg-[#F47736] px-5 py-3 text-white"
            >
              {CONTACT_CONFIG.bookingLabel}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
