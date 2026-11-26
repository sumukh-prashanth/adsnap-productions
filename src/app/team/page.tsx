import type { Metadata } from "next";
import { TeamSection } from "@/components/sections";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the people behind ADSNAP PRODUCTIONS — creators, developers, and problem-solvers.",
};

export default function TeamPage() {
  return <TeamSection />;
}
