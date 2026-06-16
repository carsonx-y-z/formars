import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { RevealGroup, RevealItem } from "@/components/motion/RevealGroup";
import { BenefitCard } from "@/components/patterns/BenefitCard";
import { benefits } from "@/data/benefits";

export function BenefitsSection() {
  return (
    <Section className="relative overflow-hidden p-0">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/benefits-bg.png')",
        }}
      />
      <div className="absolute inset-0 bg-black/30" />
      <Container className="relative py-24 md:py-32">
        <RevealGroup className="flex flex-col items-center gap-12 text-center">
          <RevealItem>
            <div className="mx-auto max-w-3xl space-y-4">
              <h2 className="font-display text-4xl font-normal tracking-[-0.05em] text-on-dark md:text-[2.5rem]">
                What Are the Potential Benefits of TRT?
              </h2>
              <p className="font-body text-lg font-light leading-6 text-on-dark/85 sm:text-xl">
                TRT works by restoring testosterone to a normal physiological
                range. The effects below are what men typically notice as levels
                return to where they should be.
              </p>
            </div>
          </RevealItem>

          <RevealGroup
            nested
            stagger={80}
            className="grid w-full max-w-[592px] grid-cols-2 gap-3 md:grid-cols-3"
          >
            {benefits.map((item) => (
              <RevealItem key={item.icon} className="w-full">
                <BenefitCard label={item.label} icon={item.icon} />
              </RevealItem>
            ))}
          </RevealGroup>
        </RevealGroup>
      </Container>
    </Section>
  );
}
