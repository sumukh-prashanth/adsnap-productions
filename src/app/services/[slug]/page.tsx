import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Section } from "@/components/layout";
import { ButtonLink, Card, Text } from "@/components/ui";
import { SERVICES, getServiceBySlug } from "@/data/services";

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.title,
    description: service.shortDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <Section surface="warm" webPositions={["top-right", "bottom-left"]}>
      <div className="max-w-3xl space-y-8">
        <ButtonLink href="/services" variant="ghost" size="sm" className="-ml-3">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          All services
        </ButtonLink>

        <div className="space-y-4">
          <Text variant="caption-3" className="font-mono text-[#F47736]">
            Service {service.index}
          </Text>
          <Text variant="heading-1" as="h1">
            {service.title}
          </Text>
          <Text variant="body-3" className="text-[#5C5C59]">
            {service.shortDescription}
          </Text>
        </div>

        <Card surface="white" className="space-y-4">
          <Text variant="title-3" as="h2">
            Confirmed scope areas
          </Text>
          <ul className="space-y-2">
            {service.deliverables.map((item) => (
              <li key={item} className="flex items-center gap-3 body-6 text-[#292929]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F47736]" />
                {item}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </Section>
  );
}
