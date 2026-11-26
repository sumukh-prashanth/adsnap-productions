import Image from "next/image";
import { SITE_CONFIG } from "@/data/site";
import { cn } from "@/lib/utils/cn";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  priority?: boolean;
}

const SIZE_DIMENSIONS = {
  sm: { width: 112, height: 34, className: "h-7 w-auto" },
  md: { width: 140, height: 42, className: "h-9 w-auto" },
  lg: { width: 180, height: 54, className: "h-12 w-auto" },
} as const;

/**
 * Renders the official ADSNAP PRODUCTIONS logo without distortion or redesign.
 */
export function BrandLogo({
  size = "md",
  className,
  priority = false,
}: BrandLogoProps) {
  const dims = SIZE_DIMENSIONS[size];

  return (
    <Image
      src={SITE_CONFIG.logoPath}
      alt="ADSNAP PRODUCTIONS official logo"
      width={dims.width}
      height={dims.height}
      priority={priority}
      className={cn("object-contain select-none", dims.className, className)}
    />
  );
}
