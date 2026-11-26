export type ProcessIconName =
  | "Search"
  | "Layers"
  | "PenTool"
  | "Code2"
  | "TrendingUp";

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName: ProcessIconName;
}

/**
 * Confirmed 5-step process data for ADSNAP PRODUCTIONS.
 * Default active step is index 2 (03 — Design).
 */
export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "discovery",
    number: "01",
    title: "Discovery",
    description: "We understand your goals, audience and the bigger picture.",
    iconName: "Search",
  },
  {
    id: "strategy",
    number: "02",
    title: "Strategy & Planning",
    description: "We turn insights into a clear, creative and actionable plan.",
    iconName: "Layers",
  },
  {
    id: "design",
    number: "03",
    title: "Design",
    description:
      "We craft meaningful, brand-aligned and user-centric experiences.",
    iconName: "PenTool",
  },
  {
    id: "development",
    number: "04",
    title: "Development",
    description:
      "We bring the design to life with clean, scalable and high-performance solutions.",
    iconName: "Code2",
  },
  {
    id: "launch",
    number: "05",
    title: "Launch & Growth",
    description:
      "We go live, measure performance and keep optimizing for long-term impact.",
    iconName: "TrendingUp",
  },
];

export const DEFAULT_ACTIVE_PROCESS_INDEX = 2; // 03 — Design
