"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PRIMARY_NAV } from "@/data/site";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ButtonLink } from "@/components/ui/Button";
import { createMenuItemVariants, MOTION_EASE } from "@/lib/motion/config";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils/cn";

/**
 * Phase 03 — Cinematic Dark Navigation Bar.
 * Left: Official ADSNAP logo | Center: 6 navigation links | Right: "Let's talk" CTA.
 */
export function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;
  const reducedMotion = useReducedMotion();
  const menuItemVariants = createMenuItemVariants(reducedMotion);

  const isContactPage = pathname === "/contact";

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isContactPage) return;
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen, isContactPage]);

  // Contact page renders its own bespoke ContactNavigation inside the dark frame
  if (isContactPage) return null;

  const isActive = (href: string, matchExact?: boolean) => {
    if (matchExact) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Primary navigation"
          className={cn(
            "flex w-full max-w-7xl items-center justify-between gap-4 rounded-2xl px-4 py-2.5",
            "border border-white/10 bg-[#111111]/80 backdrop-blur-md"
          )}
        >
          {/* Left: Official ADSNAP PRODUCTIONS logo */}
          <Link
            href="/"
            aria-label="ADSNAP PRODUCTIONS Home"
            className="flex shrink-0 items-center rounded-lg py-0.5"
          >
            <BrandLogo size="sm" priority />
          </Link>

          {/* Center: Navigation Links */}
          <ul className="hidden lg:flex items-center gap-1">
            {PRIMARY_NAV.map((item) => {
              const active = isActive(item.href, item.matchExact);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "title-4 relative inline-flex items-center gap-1.5 rounded-lg px-3 py-2",
                      "transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      active
                        ? "text-white bg-white/[0.08]"
                        : "text-[#A0A0A0] hover:text-white hover:bg-white/[0.04]"
                    )}
                  >
                    {active && (
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-[#F47736]"
                      />
                    )}
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Right: Prominent Orange CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <ButtonLink href="/#contact" variant="primary" size="sm">
                {"Let's talk"}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>

            <button
              type="button"
              onClick={() => setOpenForPath(mobileOpen ? null : pathname)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-panel"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="lg:hidden relative flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-white transition-colors duration-300 hover:border-[#F47736] cursor-pointer"
            >
              <span className="sr-only">
                {mobileOpen ? "Close menu" : "Open menu"}
              </span>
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
      </header>

      {/* Full-Height Dark Mobile Navigation Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: MOTION_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#111111]/95 px-6 pt-24 pb-8 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col gap-2">
              {PRIMARY_NAV.map((item, idx) => {
                const active = isActive(item.href, item.matchExact);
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
                      aria-current={active ? "page" : undefined}
                      onClick={() => setOpenForPath(null)}
                      className={cn(
                        "heading-4 flex items-center justify-between rounded-xl px-4 py-3 transition-colors duration-300",
                        active
                          ? "bg-white/10 text-white"
                          : "text-[#A0A0A0] hover:bg-white/[0.04] hover:text-white"
                      )}
                    >
                      <span>{item.label}</span>
                      {active && (
                        <span className="h-2 w-2 rounded-full bg-[#F47736]" />
                      )}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>

            <motion.div
              custom={PRIMARY_NAV.length}
              initial="hidden"
              animate="visible"
              variants={menuItemVariants}
              className="border-t border-white/10 pt-6"
            >
              <ButtonLink
                href="/#contact"
                variant="primary"
                size="lg"
                className="w-full"
              >
                {"Let's talk"}
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </ButtonLink>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
