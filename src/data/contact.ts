export type ContactChannelId = "email" | "whatsapp" | "phone" | "instagram";

export interface ContactChannel {
  id: ContactChannelId;
  hoverLabel: string;
  displayValue: string;
  href: string | null;
  external?: boolean;
  positionClass: string;
  tilt: { rotateX: number; rotateY: number; rotateZ: number };
  floatDelay: number;
}

/**
 * Centralized Contact & Booking Configuration for ADSNAP PRODUCTIONS.
 * Edit `instagramUrl` once the verified official profile URL is confirmed.
 */
export const CONTACT_CONFIG = {
  email: "sumukh@adsnapproductions.in",
  phoneDisplay: "+91 70269 69005",
  phoneHref: "tel:+917026969005",
  whatsappHref: "https://wa.me/917026969005",
  instagramUrl: null as string | null,
  bookingHref: "tel:+917026969005",
  bookingLabel: "Book a short call",
} as const;

export const CONTACT_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/work" },
  { label: "Team", href: "/team" },
  { label: "Contact Us", href: "/contact", active: true },
] as const;

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: "email",
    hoverLabel: "Email Us",
    displayValue: CONTACT_CONFIG.email,
    href: `mailto:${CONTACT_CONFIG.email}`,
    external: false,
    positionClass: "md:-translate-x-28 md:-translate-y-44",
    tilt: { rotateX: 8, rotateY: 16, rotateZ: -6 },
    floatDelay: 0,
  },
  {
    id: "whatsapp",
    hoverLabel: "Chat on WhatsApp",
    displayValue: CONTACT_CONFIG.phoneDisplay,
    href: CONTACT_CONFIG.whatsappHref,
    external: true,
    positionClass: "md:translate-x-28 md:-translate-y-38",
    tilt: { rotateX: 8, rotateY: -16, rotateZ: 7 },
    floatDelay: 0.45,
  },
  {
    id: "phone",
    hoverLabel: "Call Us",
    displayValue: CONTACT_CONFIG.phoneDisplay,
    href: CONTACT_CONFIG.phoneHref,
    external: false,
    positionClass: "md:-translate-x-36 md:-translate-y-16",
    tilt: { rotateX: 6, rotateY: 18, rotateZ: -8 },
    floatDelay: 0.9,
  },
  {
    id: "instagram",
    hoverLabel: "Follow on Instagram",
    displayValue: "Instagram profile pending",
    href: CONTACT_CONFIG.instagramUrl,
    external: true,
    positionClass: "md:translate-x-32 md:-translate-y-12",
    tilt: { rotateX: 6, rotateY: -18, rotateZ: 6 },
    floatDelay: 1.35,
  },
];
