import type { NavItem, StatItem, TeamMember, TestimonialItem } from "@/types";

export const SITE_CONFIG = {
  name: "ADSNAP PRODUCTIONS",
  shortName: "ADSNAP",
  tagline: "Creative technology, design, and marketing built for modern brands.",
  url: "https://www.adsnapproductions.in",
  logoPath: "/images/brand/adsnap-logo.png",
  heroReferencePath: "/images/brand/adsnap-hero-character.png",
  heroVideoPath: "/videos/adsnap-hero-2k.mp4",
  introVideoPath: "/videos/adsnap-entry.mp4",
  gallery360BgPath: "/images/brand/gallery-360-bg.jpg",
  emailPlaceholder: "{{contact_email}}",
  phonePlaceholder: "{{contact_phone}}",
  locationPlaceholder: "{{studio_location}}",
} as const;

export const PRIMARY_NAV: NavItem[] = [
  { label: "Home", href: "/#home", matchExact: true },
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Team", href: "/#team" },
  { label: "Contact", href: "/#contact" },
];

export interface SocialLinkItem {
  id: "instagram" | "linkedin" | "youtube";
  label: string;
  url: string | null;
}

/**
 * Verified social media links only.
 * Leave `url: null` until confirmed official profile URLs are supplied.
 */
export const SOCIAL_LINKS: SocialLinkItem[] = [
  { id: "instagram", label: "Instagram", url: null },
  { id: "linkedin", label: "LinkedIn", url: null },
  { id: "youtube", label: "YouTube", url: null },
];

export const LEGAL_LINKS: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms and Conditions", href: "/terms" },
];

/**
 * Confirmed ADSNAP PRODUCTIONS leadership team.
 */
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "sumukh-prashanth",
    name: "Sumukh Prashanth",
    role: "Founder and Head of Sales and Marketing",
  },
  {
    id: "harshith-prasad",
    name: "Harshith Prasad",
    role: "Head of Tech",
  },
  {
    id: "pranav",
    name: "Pranav",
    role: "Head of Design",
  },
  {
    id: "ikram",
    name: "Ikram",
    role: "Head of Social Media and Content",
  },
];

/**
 * Clearly marked editable placeholders until verified business metrics are supplied.
 */
export const IMPACT_STATS_PLACEHOLDERS: StatItem[] = [
  { id: "stat-1", value: "{{stat_value_1}}", label: "{{stat_label_1}}", isPlaceholder: true },
  { id: "stat-2", value: "{{stat_value_2}}", label: "{{stat_label_2}}", isPlaceholder: true },
  { id: "stat-3", value: "{{stat_value_3}}", label: "{{stat_label_3}}", isPlaceholder: true },
];

export const TESTIMONIAL_PLACEHOLDERS: TestimonialItem[] = [
  {
    id: "testimonial-1",
    quote: "{{testimonial_quote_1}}",
    author: "{{client_name_1}}",
    role: "{{client_role_1}}",
    company: "{{client_company_1}}",
    isPlaceholder: true,
  },
];
