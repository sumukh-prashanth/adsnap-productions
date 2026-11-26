import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/types";
import { Card } from "@/components/ui/Card";
import { Text } from "@/components/ui/Typography";

interface ProjectCardProps {
  project: ProjectItem;
}

/**
 * Reusable Portfolio Project Card foundation.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={project.href} className="group block h-full rounded-2xl">
      <Card surface="grey" interactive className="flex h-full flex-col justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Text variant="caption-4" className="text-[#5C5C59]">
              {project.category}
            </Text>
            <ArrowUpRight
              className="h-4 w-4 text-[#292929] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F47736]"
              aria-hidden="true"
            />
          </div>
          <Text variant="heading-6" className="text-[#111111]">
            {project.title}
          </Text>
          <Text variant="body-6" className="text-[#5C5C59]">
            {project.summary}
          </Text>
        </div>
      </Card>
    </Link>
  );
}
