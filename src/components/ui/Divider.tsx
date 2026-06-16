import { cn } from "@/lib/utils";

type DividerProps = {
  className?: string;
  onDark?: boolean;
};

export function Divider({ className, onDark = false }: DividerProps) {
  return (
    <hr
      className={cn(
        "h-px w-full border-0",
        onDark ? "bg-white/20" : "bg-primary/15",
        className,
      )}
    />
  );
}
