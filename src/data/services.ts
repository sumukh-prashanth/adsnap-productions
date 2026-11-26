import type { ServiceItem, ServiceSlug } from "@/types";

/**
 * Confirmed ADSNAP PRODUCTIONS core service offerings.
 */
export const SERVICES: ServiceItem[] = [
  {
    id: "web-development",
    slug: "web-development",
    index: "01",
    title: "Web Development",
    shortDescription:
      "Fast, resilient web platforms engineered with modern architecture and clean interfaces.",
    href: "/services/web-development",
    iconName: "Code2",
    deliverables: [
      "Custom web applications",
      "Marketing and brand websites",
      "Performance optimization",
    ],
  },
  {
    id: "app-development",
    slug: "app-development",
    index: "02",
    title: "App Development",
    shortDescription:
      "Native and cross platform mobile products built for speed, clarity, and daily use.",
    href: "/services/app-development",
    iconName: "Smartphone",
    deliverables: [
      "iOS and Android applications",
      "Cross platform engineering",
      "App architecture and deployment",
    ],
  },
  {
    id: "performance-marketing",
    slug: "performance-marketing",
    index: "03",
    title: "Performance Marketing",
    shortDescription:
      "Data led acquisition campaigns structured around measurable return and clear attribution.",
    href: "/services/performance-marketing",
    iconName: "TrendingUp",
    deliverables: [
      "Paid media strategy",
      "Conversion funnel optimization",
      "Campaign analytics and reporting",
    ],
  },
  {
    id: "social-media",
    slug: "social-media",
    index: "04",
    title: "Social Media",
    shortDescription:
      "Consistent brand presence, community growth, and platform native storytelling.",
    href: "/services/social-media",
    iconName: "Share2",
    deliverables: [
      "Channel strategy and calendars",
      "Community management",
      "Platform growth campaigns",
    ],
  },
  {
    id: "content-creation",
    slug: "content-creation",
    index: "05",
    title: "Content Creation",
    shortDescription:
      "Visual production, motion assets, and campaign creative designed to hold attention.",
    href: "/services/content-creation",
    iconName: "Clapperboard",
    deliverables: [
      "Brand films and short form video",
      "Campaign photography",
      "Motion graphics and creative direction",
    ],
  },
  {
    id: "ui-ux-design",
    slug: "ui-ux-design",
    index: "06",
    title: "UI/UX Design",
    shortDescription:
      "Structured design systems, interactive prototypes, and user focused product interfaces.",
    href: "/services/ui-ux-design",
    iconName: "PenTool",
    deliverables: [
      "Design systems and tokens",
      "Product and web interface design",
      "Interactive prototyping",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === (slug as ServiceSlug));
}
