import type { Metadata } from "next";
import { Section } from "@/components/layout";
import { Text } from "@/components/ui";
import { ProjectCard } from "@/components/portfolio";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Portfolio architecture for ADSNAP PRODUCTIONS case studies and projects.",
};

export default function WorkPage() {
  return (
    <Section surface="warm" webPositions={["top-right"]}>
      <div className="space-y-12">
        <div className="max-w-2xl space-y-4">
          <Text variant="caption-3" className="font-mono text-[#F47736]">
            Work Archive
          </Text>
          <Text variant="heading-1" as="h1">
            Portfolio architecture
          </Text>
          <Text variant="body-3" className="text-[#5C5C59]">
            Editable project slots prepared for the inverted wall gallery and
            case study phases.
          </Text>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </Section>
  );
}
