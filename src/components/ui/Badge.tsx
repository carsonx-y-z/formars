import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type BadgeVariant = "category" | "status-light" | "status-dark";

type BadgeProps = {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
};

const variantStyles: Record<BadgeVariant, string> = {
  category: "bg-white/10 text-on-dark",
  "status-light": "bg-white text-primary",
  "status-dark": "bg-dark text-on-dark",
};

export function Badge({ children, variant = "category", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center rounded-full px-2 font-display text-sm font-medium tracking-tight",
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
