import { cn } from "@/lib/utils";
import type { ProductCategory } from "@/data/products";

type CategoryBadgeProps = {
  category: ProductCategory;
  className?: string;
};

export function CategoryBadge({ category, className }: CategoryBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center overflow-hidden rounded-full border border-primary text-sm font-medium tracking-tight",
        className,
      )}
    >
      <span className="flex size-6 items-center justify-center bg-accent">
        <svg
          width="12"
          height="12"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden
          className="text-on-dark"
        >
          <path
            d="M8 2L9.5 6.5H14L10.5 9L12 14L8 11L4 14L5.5 9L2 6.5H6.5L8 2Z"
            fill="currentColor"
          />
        </svg>
      </span>
      <span className="px-2 font-display uppercase tracking-tight text-primary">
        {category}
      </span>
    </span>
  );
}
