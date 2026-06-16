import { BodyText, DisplayHeading, Eyebrow } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type SectionHeaderProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  onDark?: boolean;
  className?: string;
  align?: "left" | "split" | "center";
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  onDark = false,
  className,
  align = "left",
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        align === "split"
          ? "grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end"
          : align === "center"
            ? "mx-auto flex max-w-3xl flex-col items-center gap-8 text-center"
            : "max-w-4xl",
        className,
      )}
    >
      <div className="space-y-3">
        {eyebrow ? (
          <Eyebrow className={onDark ? "text-on-dark/70" : undefined}>
            {eyebrow}
          </Eyebrow>
        ) : null}
        <DisplayHeading
          className={cn(
            "text-4xl leading-10 md:text-[2.25rem]",
            onDark && "text-on-dark",
          )}
        >
          {title}
        </DisplayHeading>
      </div>
      {description ? (
        <BodyText
          className={cn(
            "max-w-xl text-base leading-5",
            onDark ? "text-on-dark/80" : "text-primary/80",
          )}
        >
          {description}
        </BodyText>
      ) : null}
    </div>
  );
}
