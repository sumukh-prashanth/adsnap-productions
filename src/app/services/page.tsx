import type { Metadata } from "next";
import { Section } from "@/components/layout";
import { Text } from "@/components/ui";
import { ServiceCard } from "@/components/services";
import { SERVICES } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore the six core digital disciplines at ADSNAP PRODUCTIONS.",
};

export default function ServicesPage() {
  return (
    <Section surface="warm" webPositions={["top-right"]}>
      <div className="space-y-12">
        <div className="max-w-2xl space-y-4">
          <Text variant="caption-3" className="font-mono text-[#F47736]">
            Services Overview
          </Text>
          <Text variant="heading-1" as="h1">
            Six disciplines built to ship together
          </Text>
          <Text variant="body-3" className="text-[#5C5C59]">
            Route foundation for the ADSNAP PRODUCTIONS services index.
            Interactive service breakdowns will be expanded in later phases.
          </Text>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </Section>
  );
}
