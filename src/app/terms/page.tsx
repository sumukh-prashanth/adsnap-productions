import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { Section } from "@/components/layout";
import { ButtonLink, Text } from "@/components/ui";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms and conditions for ADSNAP PRODUCTIONS.",
};

export default function TermsPage() {
  return (
    <Section surface="warm">
      <div className="max-w-3xl space-y-6">
        <ButtonLink href="/" variant="ghost" size="sm" className="-ml-3">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to home
        </ButtonLink>
        <Text variant="heading-2" as="h1">
          Terms and Conditions
        </Text>
        <Text variant="body-3" className="text-[#5C5C59]">
          {"{{terms_and_conditions_content}}"}
        </Text>
      </div>
    </Section>
  );
}
