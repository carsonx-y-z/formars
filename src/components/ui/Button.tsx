import { cn } from "@/lib/utils";
import { Dot } from "./Dot";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary-white" | "primary-dark" | "ghost" | "outline-white";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  showDot?: boolean;
  fullWidth?: boolean;
  children: ReactNode;
};

export const buttonStyles: Record<ButtonVariant, string> = {
  "primary-white":
    "bg-white text-primary hover:bg-white/90 focus-visible:ring-white/60",
  "primary-dark":
    "bg-dark text-on-dark hover:bg-dark/90 focus-visible:ring-dark/40",
  ghost:
    "border border-white/30 bg-white/5 text-on-dark backdrop-blur-sm hover:bg-white/10 focus-visible:ring-white/40",
  "outline-white":
    "border border-white/40 bg-transparent text-on-dark hover:bg-white/10 focus-visible:ring-white/40",
};

export function Button({
  variant = "primary-white",
  showDot = false,
  fullWidth = false,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex h-14 items-center justify-center gap-2.5 rounded-[2rem] px-10 text-base font-normal transition-colors focus-visible:outline-none focus-visible:ring-2",
        buttonStyles[variant],
        fullWidth && "w-full",
        className,
      )}
      {...props}
    >
      {showDot ? <Dot /> : null}
      <span>{children}</span>
    </button>
  );
}
