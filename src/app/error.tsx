"use client";

import { useEffect } from "react";
import { RotateCcw, ArrowLeft } from "lucide-react";
import { Section } from "@/components/layout";
import { Button, ButtonLink, Text } from "@/components/ui";

interface ErrorBoundaryProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorBoundary({ error, reset }: ErrorBoundaryProps) {
  useEffect(() => {
    console.error("Application error boundary:", error);
  }, [error]);

  return (
    <Section
      surface="warm"
      webPositions={["top-right"]}
      className="min-h-[70vh] flex items-center"
    >
      <div className="max-w-xl space-y-6">
        <Text variant="caption-3" className="font-mono text-[#F47736]">
          Application Error
        </Text>
        <Text variant="heading-3" as="h1" className="text-[#111111]">
          Something interrupted this view
        </Text>
        <Text variant="body-3" className="text-[#5C5C59]">
          An unexpected rendering error occurred. Try reloading this section or
          return to the homepage.
        </Text>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button onClick={reset} variant="primary" size="md">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Try again
          </Button>
          <ButtonLink href="/" variant="outline" size="md">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to home
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
