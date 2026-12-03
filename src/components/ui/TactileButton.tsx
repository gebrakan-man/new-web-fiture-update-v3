import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type TactileVariant = "primary" | "mint" | "dark" | "secondary";
type TactileSize = "sm" | "md" | "lg";

interface BaseProps {
  variant?: TactileVariant;
  size?: TactileSize;
  showArrow?: boolean;
  className?: string;
  children: React.ReactNode;
}

type TactileLinkProps = BaseProps & {
  href: string;
  onClick?: () => void;
  type?: never;
};

type TactileButtonElementProps = BaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

export type TactileButtonProps = TactileLinkProps | TactileButtonElementProps;

const VARIANT_CLASSES: Record<TactileVariant, string> = {
  primary: "tactile-btn-primary",
  mint: "tactile-btn-mint",
  dark: "tactile-btn-dark",
  secondary: "tactile-btn-secondary",
};

const SIZE_CLASSES: Record<TactileSize, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-11 px-5 text-[15px] sm:h-12 sm:px-6",
  lg: "h-12 px-6 text-base sm:h-[52px] sm:px-7",
};

export function TactileButton(props: TactileButtonProps) {
  const {
    variant = "primary",
    size = "md",
    showArrow = true,
    className,
    children,
  } = props;

  const classes = cn(
    "tactile-btn",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  const inner = (
    <>
      <span>{children}</span>
      {showArrow && (
        <span className="tactile-btn-arrow" aria-hidden="true">
          <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} />
        </span>
      )}
    </>
  );

  if ("href" in props && typeof props.href === "string") {
    return (
      <Link href={props.href} onClick={props.onClick} className={classes}>
        {inner}
      </Link>
    );
  }

  const {
    variant: _v,
    size: _s,
    showArrow: _a,
    className: _c,
    children: _ch,
    type = "button",
    ...buttonProps
  } = props;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {inner}
    </button>
  );
}
