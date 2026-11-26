import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export type TextVariant =
  | "heading-1"
  | "heading-2"
  | "heading-3"
  | "heading-4"
  | "heading-5"
  | "heading-6"
  | "title-1"
  | "title-2"
  | "title-3"
  | "title-4"
  | "title-5"
  | "body-1"
  | "body-2"
  | "body-3"
  | "body-4"
  | "body-5"
  | "body-6"
  | "caption-1"
  | "caption-2"
  | "caption-3"
  | "caption-4"
  | "caption-5";

interface TextProps {
  as?: ElementType;
  variant?: TextVariant;
  className?: string;
  children: ReactNode;
}

const DEFAULT_TAG_MAP: Record<TextVariant, ElementType> = {
  "heading-1": "h1",
  "heading-2": "h2",
  "heading-3": "h3",
  "heading-4": "h4",
  "heading-5": "h5",
  "heading-6": "h6",
  "title-1": "h3",
  "title-2": "h4",
  "title-3": "h5",
  "title-4": "h6",
  "title-5": "span",
  "body-1": "p",
  "body-2": "p",
  "body-3": "p",
  "body-4": "p",
  "body-5": "p",
  "body-6": "p",
  "caption-1": "span",
  "caption-2": "span",
  "caption-3": "span",
  "caption-4": "span",
  "caption-5": "span",
};

/**
 * Enforces named text styles from the ADSNAP Design System (SKILL.md B1).
 */
export function Text({
  as,
  variant = "body-3",
  className,
  children,
}: TextProps) {
  const Component = as ?? DEFAULT_TAG_MAP[variant];
  return <Component className={cn(variant, className)}>{children}</Component>;
}
