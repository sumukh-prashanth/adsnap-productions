import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ServiceItem } from "@/types";
import { Card } from "@/components/ui/Card";
import { Text } from "@/components/ui/Typography";

interface ServiceCardProps {
  service: ServiceItem;
}

/**
 * Reusable Service Card foundation.
 * Interactive hover/motion enhancements will be expanded in Phase 05.
 */
export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link href={service.href} className="group block h-full rounded-2xl">
      <Card surface="white" interactive className="flex h-full flex-col justify-between gap-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Text variant="caption-3" className="font-mono text-[#F47736]">
              {service.index}
            </Text>
            <ArrowUpRight
              className="h-4 w-4 text-[#292929] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F47736]"
              aria-hidden="true"
            />
          </div>
          <Text variant="heading-6" className="text-[#111111]">
            {service.title}
          </Text>
          <Text variant="body-6" className="text-[#5C5C59]">
            {service.shortDescription}
          </Text>
        </div>
      </Card>
    </Link>
  );
}
