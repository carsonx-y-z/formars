import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type TypographyProps = {
  children: ReactNode;
  className?: string;
  as?: "p" | "span" | "h1" | "h2" | "h3" | "h4";
};

export function Eyebrow({ children, className, as: Component = "p" }: TypographyProps) {
  return (
    <Component
      className={cn(
        "font-body text-sm font-light uppercase tracking-wide text-primary",
        className,
      )}
    >
      {children}
    </Component>
  );
}

export function DisplayHeading({ children, className, as: Component = "h2" }: TypographyProps) {
  return (
    <Component
      className={cn(
        "font-display font-semibold tracking-[-0.05em] text-primary",
        className,
      )}
    >
      {children}
    </Component>
  );
}

export function BodyText({ children, className, as: Component = "p" }: TypographyProps) {
  return (
    <Component className={cn("font-body text-base font-light leading-5 text-primary", className)}>
      {children}
    </Component>
  );
}
