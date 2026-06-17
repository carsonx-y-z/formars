import { FaqSection } from "@/components/sections/FaqSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { ProductHeroSection } from "@/components/sections/ProductHeroSection";
import { ReadyToSeeSection } from "@/components/sections/ReadyToSeeSection";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { VitalityCtaSection } from "@/components/sections/VitalityCtaSection";
import type { Product } from "@/data/products";

type ProductDetailPageProps = {
  product: Product;
};

export function ProductDetailPage({ product }: ProductDetailPageProps) {
  return (
    <div className="min-h-screen bg-page">
      <ProductHeroSection product={product} />
      <HowItWorksSection />
      <ReadyToSeeSection productName={product.name} />
      <FaqSection />
      <VitalityCtaSection />
      <SiteFooter />
    </div>
  );
}
