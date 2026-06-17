import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { CategoryBadge } from "@/components/patterns/CategoryBadge";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Divider } from "@/components/ui/Divider";
import {
  formatProductPrice,
  productStatusLabels,
  type Product,
} from "@/data/products";

const trustBadges = [
  "Free & Fast Shipping",
  "No insurance needed",
  "100% money-back guarantee",
];

function CheckIcon() {
  return (
    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/15">
      <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden>
        <path
          d="M1 4L3.5 6.5L9 1"
          stroke="#fc5d09"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

type ProductHeroSectionProps = {
  product: Product;
};

export function ProductHeroSection({ product }: ProductHeroSectionProps) {
  const priceLabel = formatProductPrice(product);

  return (
    <div className="bg-page">
      <SiteHeader onDark={false} className="relative border-b border-primary/10" />
      <Container className="py-8 md:py-12">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-section-alt">
            <Image
              src={product.image}
              alt={product.title}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div className="flex flex-col gap-6 lg:py-6 lg:pl-4">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <CategoryBadge category={product.category} />
                {product.status ? (
                  <Badge
                    variant={
                      product.status === "best seller" ? "status-light" : "status-dark"
                    }
                  >
                    {productStatusLabels[product.status]}
                  </Badge>
                ) : null}
              </div>

              <h1 className="font-display text-4xl font-semibold uppercase tracking-tight text-primary md:text-[2.75rem] md:leading-[1.1]">
                {product.title}
              </h1>

              <p className="max-w-xl font-body text-base font-light leading-5 text-primary/85">
                {product.description}
              </p>

              <div className="space-y-2">
                <p className="font-body text-base font-light text-primary/85">
                  Starting at
                </p>
                <p className="font-display text-4xl font-medium tracking-tight text-primary md:text-[2.75rem]">
                  {priceLabel}
                </p>
              </div>
            </div>

            <Divider />

            <ul className="space-y-3">
              {product.usps.map((usp) => (
                <li key={usp} className="flex items-start gap-3">
                  <CheckIcon />
                  <span className="font-body text-base font-light leading-5 text-primary/85">
                    {usp}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2">
              {trustBadges.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-full bg-section-alt py-2 pl-2 pr-4 font-body text-sm text-primary"
                >
                  <CheckIcon />
                  {badge}
                </span>
              ))}
            </div>

            <Button variant="primary-dark" showDot fullWidth>
              Get Started
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
