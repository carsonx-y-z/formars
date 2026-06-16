import { cn } from "@/lib/utils";

type DotProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
};

const sizeMap = {
  sm: "size-2",
  md: "size-2.5",
  lg: "size-3",
};

export function Dot({ className, size = "md" }: DotProps) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block shrink-0 rounded-full bg-accent",
        sizeMap[size],
        className,
      )}
    />
  );
}
