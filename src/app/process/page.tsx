import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { Section } from "@/components/layout";
import { ButtonLink, Card, Text } from "@/components/ui";

export const metadata: Metadata = {
  title: "Process",
  description: "How ADSNAP PRODUCTIONS designs, engineers, and ships digital work.",
};

export default function ProcessPage() {
  return (
    <Section surface="dark" webPositions={["top-right"]}>
      <div className="max-w-3xl space-y-8">
        <ButtonLink href="/" variant="outline-dark" size="sm">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to home
        </ButtonLink>

        <div className="space-y-4">
          <Text variant="caption-3" className="font-mono text-[#F47736]">
            Process
          </Text>
          <Text variant="heading-1" as="h1" className="text-white">
            Five steps from concept to launch
          </Text>
          <Text variant="body-3" className="text-[#A0A0A0]">
            Process route foundation prepared for the interactive overlay grid
            experience in an upcoming phase.
          </Text>
        </div>

        <Card surface="dark" className="space-y-2">
          <Text variant="title-4" as="h2" className="text-white">
            Phase scaffold
          </Text>
          <Text variant="body-6" className="text-[#A0A0A0]">
            Detailed five step workflow and interactive grid transitions will
            be added in the Process phase.
          </Text>
        </Card>
      </div>
    </Section>
  );
}
