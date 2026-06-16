import { cn } from "@/lib/utils";
import { Dot } from "./Dot";

type LogoProps = {
  className?: string;
  onDark?: boolean;
};

export function Logo({ className, onDark = true }: LogoProps) {
  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      <Dot size="lg" />
      <span
        className={cn(
          "font-display text-xl font-bold tracking-tight",
          onDark ? "text-on-dark" : "text-primary",
        )}
      >
        MARS
      </span>
    </div>
  );
}
