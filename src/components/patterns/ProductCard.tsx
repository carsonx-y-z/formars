import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { Product } from "@/data/products";
import { productStatusLabels } from "@/data/products";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const statusLabel = productStatusLabels[product.status];

  return (
    <article className="flex h-[500px] w-full min-w-0 flex-col overflow-hidden rounded-[1.5rem] bg-black/10 text-left text-primary backdrop-blur-md">
      <div className="space-y-3 p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Badge className="bg-black/10 text-primary">{product.category}</Badge>
          <Badge
            variant={product.status === "best seller" ? "status-light" : "status-dark"}
          >
            {statusLabel}
          </Badge>
        </div>
        <h3 className="font-body text-2xl leading-6">{product.title}</h3>
      </div>

      <div className="relative flex flex-1 items-center justify-center px-6">
        <Image
          src="/images/treatments-ph.png"
          alt=""
          width={84}
          height={178}
          className="h-auto max-h-[178px] w-auto object-contain"
        />
      </div>

      <div className="flex gap-2 p-6 pt-0">
        <Button variant="primary-dark" className="h-14 flex-1 px-4">
          Get Started
        </Button>
        <Button variant="primary-white" className="h-14 flex-1 px-4">
          Learn more
        </Button>
      </div>
    </article>
  );
}
