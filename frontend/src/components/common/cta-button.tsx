import React from "react";
import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type CTAButtonVariant = "primary" | "secondary";
type CTAButtonSize = "sm" | "md";

type CommonProps = {
  variant?: CTAButtonVariant;
  size?: CTAButtonSize;
  className?: string;
  children: ReactNode;
};

type LinkCTAProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps | "href"> & {
    href: string;
    external?: boolean;
  };

type NativeButtonCTAProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: undefined;
  };

export type CTAButtonProps = LinkCTAProps | NativeButtonCTAProps;

const VARIANT_CLASSES: Record<CTAButtonVariant, string> = {
  primary:
    "border-foreground bg-foreground text-background hover:border-utils-scent-orange hover:bg-utils-scent-orange hover:text-foreground",
  secondary:
    "border-border-color bg-white text-foreground hover:border-foreground",
};

const SIZE_CLASSES: Record<CTAButtonSize, string> = {
  sm: "min-h-9 px-4 py-1.5 text-xs",
  md: "min-h-11 px-6 py-3 text-sm",
};

const BASE_CLASSES =
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded border font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground disabled:cursor-not-allowed disabled:opacity-50";

/**
 * Shared CTA component supporting internal Next.js routes, external links, and native buttons.
 */
export default function CTAButton(props: CTAButtonProps) {
  const { variant = "primary", size = "md", className, children } = props;
  const classes = cn(
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  );

  if (typeof props.href === "string") {
    const {
      href,
      external,
      variant: _variant,
      size: _size,
      className: _className,
      children: _children,
      rel,
      target,
      ...anchorProps
    } = props;

    if (href.startsWith("#") || external) {
      return (
        <a
          href={href}
          target={external ? (target ?? "_blank") : target}
          rel={external ? (rel ?? "noopener noreferrer") : rel}
          className={classes}
          {...anchorProps}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const {
    href: _href,
    variant: _variant,
    size: _size,
    className: _className,
    children: _children,
    type = "button",
    ...buttonProps
  } = props;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
