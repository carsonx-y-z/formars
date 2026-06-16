import { BenefitsSection } from "@/components/sections/BenefitsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SymptomsSection } from "@/components/sections/SymptomsSection";
import { VitalityCtaSection } from "@/components/sections/VitalityCtaSection";

export function HomePage() {
  return (
    <div className="bg-page">
      <HeroSection />
      <HowItWorksSection />
      <PricingSection />
      <BenefitsSection />
      <SymptomsSection />
      <FaqSection />
      <VitalityCtaSection />
      <SiteFooter />
    </div>
  );
}
