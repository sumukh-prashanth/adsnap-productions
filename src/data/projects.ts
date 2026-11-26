import type { ProjectItem } from "@/types";

/**
 * Editable portfolio exhibition registry for the 360° Circular Art Gallery.
 * Case study descriptions and measurable results remain clearly marked
 * placeholders until confirmed project data is provided.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "project-slot-1",
    slug: "project-01",
    title: "Web Platform Exhibition",
    category: "Web Development",
    medium: "web",
    year: "{{year}}",
    summary: "{{project_summary_01}}",
    href: "/work/project-01",
    isPlaceholder: true,
  },
  {
    id: "project-slot-2",
    slug: "project-02",
    title: "Mobile Interface Study",
    category: "App Development",
    medium: "app",
    year: "{{year}}",
    summary: "{{project_summary_02}}",
    href: "/work/project-02",
    isPlaceholder: true,
  },
  {
    id: "project-slot-3",
    slug: "project-03",
    title: "Brand Identity System",
    category: "UI/UX Design",
    medium: "branding",
    year: "{{year}}",
    summary: "{{project_summary_03}}",
    href: "/work/project-03",
    isPlaceholder: true,
    coverImage: "/images/brand/adsnap-logo.png",
  },
  {
    id: "project-slot-4",
    slug: "project-04",
    title: "Social Campaign Series",
    category: "Social Media",
    medium: "social",
    year: "{{year}}",
    summary: "{{project_summary_04}}",
    href: "/work/project-04",
    isPlaceholder: true,
  },
  {
    id: "project-slot-5",
    slug: "project-05",
    title: "Interactive Motion Wall",
    category: "Digital Display",
    medium: "digital",
    year: "{{year}}",
    summary: "{{project_summary_05}}",
    href: "/work/project-05",
    isPlaceholder: true,
  },
  {
    id: "project-slot-6",
    slug: "project-06",
    title: "Studio Production Frame",
    category: "Content Creation",
    medium: "bts",
    year: "{{year}}",
    summary: "{{project_summary_06}}",
    href: "/work/project-06",
    isPlaceholder: true,
    coverImage: "/images/brand/adsnap-hero-character.png",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
