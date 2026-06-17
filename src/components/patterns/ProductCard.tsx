import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonStyles } from "@/components/ui/Button";
import { CategoryBadge } from "@/components/patterns/CategoryBadge";
import { cn } from "@/lib/utils";
import {
  formatProductPrice,
  productStatusLabels,
  type Product,
} from "@/data/products";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const statusLabel = product.status
    ? productStatusLabels[product.status]
    : null;

  return (
    <article className="flex h-[500px] w-full min-w-0 flex-col overflow-hidden rounded-[1.5rem] bg-page text-left text-primary">
      <div className="space-y-3 p-6">
        <div className="flex flex-wrap items-center gap-2">
          <CategoryBadge category={product.category} />
          {statusLabel ? (
            <Badge
              variant={
                product.status === "best seller" ? "status-light" : "status-dark"
              }
            >
              {statusLabel}
            </Badge>
          ) : null}
        </div>
        <h3 className="font-body text-2xl leading-6">{product.title}</h3>
        <p className="font-body text-sm font-light text-primary/80">
          From {formatProductPrice(product)}
        </p>
      </div>

      <div className="relative min-h-0 flex-1 overflow-hidden bg-page">
        <Image
          src={product.cardImage}
          alt={product.title}
          fill
          unoptimized
          className="object-contain object-center"
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
        />
      </div>

      <div className="flex gap-2 p-6 pt-0">
        <Button variant="primary-dark" className="h-14 flex-1 px-4">
          Get Started
        </Button>
        <Link
          href={`/products/${product.slug}`}
          className={cn(
            "inline-flex h-14 flex-1 items-center justify-center rounded-[2rem] px-4 text-base font-normal transition-colors",
            buttonStyles["primary-white"],
          )}
        >
          Learn more
        </Link>
      </div>
    </article>
  );
}
