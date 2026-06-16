import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { RevealGroup, RevealItem } from "@/components/motion/RevealGroup";
import { Button } from "@/components/ui/Button";
import { Divider } from "@/components/ui/Divider";
import { SiteHeader } from "./SiteHeader";

export function HeroSection() {
  return (
    <Section className="relative flex min-h-svh flex-col overflow-hidden p-0">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.25) 40%, rgba(0,0,0,0.05) 70%), url('/images/hero.png')",
        }}
      />
      <SiteHeader />
      <Container className="relative z-10 flex flex-1 flex-col justify-end pb-10 pt-20 md:pb-14 md:pt-16">
        <RevealGroup className="max-w-5xl space-y-8" start="top 85%" stagger={120}>
          <RevealItem>
            <h1 className="font-display text-4xl font-medium leading-[1.05] tracking-[-0.05em] text-on-dark sm:text-5xl lg:text-[3.5rem] lg:leading-[1.14]">
              Doctor-prescribed TRT.
              <br />
              shipped straight to your door.
            </h1>
          </RevealItem>
          <RevealItem>
            <Divider onDark className="max-w-[688px]" />
          </RevealItem>
          <RevealItem>
            <div className="max-w-2xl space-y-6">
              <div className="space-y-4">
                <p className="font-body text-lg leading-6 text-on-dark sm:text-xl sm:leading-7">
                  No clinics or waiting rooms. 100% online from start to finish.
                  Prescribed by US-licensed physicians and dosed to your own
                  bloodwork.
                </p>
                <p className="font-body text-lg font-light leading-6 text-on-dark/85 sm:text-xl">
                  Check if you qualify with our quick free questionnaire.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button showDot>Get Started</Button>
                <Button variant="ghost">View Pricing</Button>
              </div>
            </div>
          </RevealItem>
        </RevealGroup>
      </Container>
    </Section>
  );
}
