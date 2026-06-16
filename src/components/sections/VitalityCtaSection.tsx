import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { RevealGroup, RevealItem } from "@/components/motion/RevealGroup";
import { Button } from "@/components/ui/Button";

export function VitalityCtaSection() {
  return (
    <Section className="bg-page pb-16">
      <Container>
        <div
          className="relative flex min-h-[28rem] items-center justify-center overflow-hidden rounded-[2rem] bg-cover bg-center px-8 py-20 sm:min-h-[32rem] sm:px-12 sm:py-28"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.55) 100%), url('/images/cta-bg.png')",
          }}
        >
          <RevealGroup className="relative mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
            <RevealItem>
              <h2 className="font-display text-4xl font-semibold leading-[1.08] tracking-[-0.05em] text-on-dark sm:text-[2.75rem]">
                Take Control
                <br />
                of Your Vitality
              </h2>
            </RevealItem>
            <RevealItem>
              <p className="max-w-xl font-body text-base font-light leading-5 text-on-dark/85 sm:text-lg">
                Don&apos;t guess when it comes to your health. Get accurate lab
                testing and expert clinical guidance today.
              </p>
            </RevealItem>
            <RevealItem>
              <Button showDot>Get Started</Button>
            </RevealItem>
          </RevealGroup>
        </div>
      </Container>
    </Section>
  );
}
