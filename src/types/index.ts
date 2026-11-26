/**
 * ADSNAP PRODUCTIONS — Core Domain & Architecture Types
 */

export type ServiceSlug =
  | "web-development"
  | "app-development"
  | "performance-marketing"
  | "social-media"
  | "content-creation"
  | "ui-ux-design";

export interface ServiceItem {
  id: string;
  slug: ServiceSlug;
  index: string;
  title: string;
  shortDescription: string;
  href: `/services/${ServiceSlug}`;
  iconName:
    | "Code2"
    | "Smartphone"
    | "TrendingUp"
    | "Share2"
    | "Clapperboard"
    | "PenTool";
  deliverables: string[];
}

export type ExhibitionMedium =
  | "web"
  | "app"
  | "branding"
  | "social"
  | "bts"
  | "digital";

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  medium: ExhibitionMedium;
  year: string;
  summary: string;
  href: `/work/${string}`;
  isPlaceholder?: boolean;
  coverImage?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bioPlaceholder?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  isPlaceholder: true;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
  isPlaceholder: true;
}

export interface NavItem {
  label: string;
  href: string;
  matchExact?: boolean;
}

export type SurfaceTheme = "light" | "warm" | "grey" | "dark";
