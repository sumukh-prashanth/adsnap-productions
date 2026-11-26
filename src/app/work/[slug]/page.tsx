import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Section } from "@/components/layout";
import { ButtonLink, Card, Text } from "@/components/ui";
import { PROJECTS, getProjectBySlug } from "@/data/projects";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <Section surface="warm" webPositions={["top-right"]}>
      <div className="max-w-3xl space-y-8">
        <ButtonLink href="/work" variant="ghost" size="sm" className="-ml-3">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All work
        </ButtonLink>

        <div className="space-y-4">
          <Text variant="caption-3" className="font-mono text-[#F47736]">
            {project.category}
          </Text>
          <Text variant="heading-1" as="h1">
            {project.title}
          </Text>
          <Text variant="body-3" className="text-[#5C5C59]">
            {project.summary}
          </Text>
        </div>

        <Card surface="white" className="space-y-2">
          <Text variant="title-4" as="h2">
            Case study scaffold
          </Text>
          <Text variant="body-6" className="text-[#5C5C59]">
            Structured route ready for verified project deliverables, visuals,
            and outcomes in Phase 08.
          </Text>
        </Card>
      </div>
    </Section>
  );
}
