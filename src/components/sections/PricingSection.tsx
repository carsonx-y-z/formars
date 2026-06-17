"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { RevealGroup, RevealItem } from "@/components/motion/RevealGroup";
import { CarouselControls } from "@/components/patterns/CarouselControls";
import { ProductCard } from "@/components/patterns/ProductCard";
import { DisplayHeading } from "@/components/ui/Typography";
import { products } from "@/data/products";

export function PricingSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    slidesToScroll: 1,
  });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi, onSelect]);

  return (
    <Section className="bg-section-alt">
      <Container>
        <RevealGroup className="flex flex-col items-center gap-10 text-center">
          <RevealItem>
            <DisplayHeading className="text-[2.5rem] font-medium leading-10">
              Treatments
            </DisplayHeading>
          </RevealItem>

          <RevealGroup
            nested
            stagger={100}
            className="hidden w-full gap-2 md:grid md:grid-cols-2 xl:grid-cols-4"
          >
            {products.map((product) => (
              <RevealItem key={product.id}>
                <ProductCard product={product} />
              </RevealItem>
            ))}
          </RevealGroup>

          <RevealItem className="w-full md:hidden">
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex gap-2">
                {products.map((product) => (
                  <div key={product.id} className="min-w-0 shrink-0 basis-full">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-6 flex justify-center">
              <CarouselControls
                onPrev={() => emblaApi?.scrollPrev()}
                onNext={() => emblaApi?.scrollNext()}
                canPrev={canPrev}
                canNext={canNext}
              />
            </div>
          </RevealItem>
        </RevealGroup>
      </Container>
    </Section>
  );
}
