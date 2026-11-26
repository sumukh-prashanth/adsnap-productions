import { ArrowLeft } from "lucide-react";
import { Section } from "@/components/layout";
import { ButtonLink, Text } from "@/components/ui";

export default function NotFound() {
  return (
    <Section
      surface="warm"
      webPositions={["top-right", "bottom-left"]}
      className="min-h-[70vh] flex items-center"
    >
      <div className="max-w-xl space-y-6">
        <Text variant="caption-3" className="font-mono text-[#F47736]">
          404
        </Text>
        <Text variant="heading-2" as="h1" className="text-[#111111]">
          This page could not be found
        </Text>
        <Text variant="body-3" className="text-[#5C5C59]">
          The route you requested does not exist or has moved. Return to the
          main studio overview to continue exploring.
        </Text>
        <div className="pt-2">
          <ButtonLink href="/" variant="primary" size="md">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
