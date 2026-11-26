"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LEGAL_LINKS, PRIMARY_NAV, SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Text } from "@/components/ui/Typography";
import { WebBackdrop } from "@/components/web";

/**
 * Global Footer Foundation.
 * Hidden on /contact so the 3D Contact stage fits cleanly on a single viewport.
 */
export function Footer() {
  const pathname = usePathname();
  if (pathname === "/contact") return null;
  return (
    <footer className="relative overflow-hidden bg-[#111111] text-white border-t border-white/10">
      <WebBackdrop theme="dark" intensity="subtle" positions={["top-right"]} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" aria-label="ADSNAP PRODUCTIONS Home" className="inline-block">
              <BrandLogo size="md" />
            </Link>
            <Text variant="body-6" className="max-w-sm text-[#9B9B9B]">
              {SITE_CONFIG.tagline}
            </Text>
          </div>

          <div className="md:col-span-3 space-y-3">
            <Text variant="title-4" className="text-white">
              Navigation
            </Text>
            <ul className="space-y-2">
              {PRIMARY_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="body-6 text-[#9B9B9B] transition-colors duration-300 hover:text-[#F47736]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <Text variant="title-4" className="text-white">
              Services
            </Text>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={service.href}
                    className="body-6 text-[#9B9B9B] transition-colors duration-300 hover:text-[#F47736]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <Text variant="caption-4" className="text-[#9B9B9B]">
            2026 {SITE_CONFIG.name}. All rights reserved.
          </Text>
          <ul className="flex items-center gap-6">
            {LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="caption-4 text-[#9B9B9B] transition-colors duration-300 hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
