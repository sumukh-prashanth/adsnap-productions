"use client";

import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "outline-dark"
  | "ghost";
export type ButtonSize = "lg" | "md" | "sm";

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  isLoading?: boolean;
}

type ButtonProps = BaseButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonLinkProps = BaseButtonProps & {
  href: string;
  ariaLabel?: string;
};

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[#F47736] text-white hover:bg-[#E06626] border border-transparent",
  secondary:
    "bg-[#111111] text-white hover:bg-[#292929] border border-transparent",
  outline:
    "bg-transparent text-[#111111] border border-black/15 hover:border-black/35 hover:bg-black/[0.03]",
  "outline-dark":
    "bg-transparent text-white border border-white/20 hover:border-[#F47736] hover:bg-white/[0.04]",
  ghost:
    "bg-transparent text-[#111111] border border-transparent hover:bg-black/[0.04]",
};

/**
 * Spacing per SKILL.md B2: Main buttons use 8px vertical (py-2), 12px horizontal (px-3).
 */
const SIZE_CLASSES: Record<ButtonSize, string> = {
  lg: "button-lg py-3 px-4 rounded-xl",
  md: "button-md py-2 px-3 rounded-lg",
  sm: "button-sm py-2 px-3 rounded-lg",
};

const BASE_BUTTON_CLASSES =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap select-none " +
  "transition-[background-color,border-color,color,transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] " +
  "active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  isLoading = false,
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={cn(
        BASE_BUTTON_CLASSES,
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    >
      {isLoading ? (
        <span className="inline-block h-4 w-16 rounded bg-current opacity-30 animate-pulse" />
      ) : (
        children
      )}
    </button>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ariaLabel,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={cn(
        BASE_BUTTON_CLASSES,
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
    >
      {children}
    </Link>
  );
}
