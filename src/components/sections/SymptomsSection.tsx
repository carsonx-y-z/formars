import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { RevealGroup, RevealItem } from "@/components/motion/RevealGroup";
import { SectionHeader } from "@/components/patterns/SectionHeader";
import { SymptomCard } from "@/components/patterns/SymptomCard";
import { Button } from "@/components/ui/Button";
import { symptoms } from "@/data/symptoms";

export function SymptomsSection() {
  return (
    <Section className="bg-page">
      <Container>
        <RevealGroup className="flex flex-col items-center gap-12 text-center">
          <RevealItem>
            <SectionHeader
              align="center"
              title={
                <>
                  Feel Like a Shadow of
                  <br />
                  Your Former Self?
                </>
              }
              description="Aging is inevitable. Crashing isn't. If you're pushing through the day on caffeine and willpower, it's likely not a motivation problem—it's a hormone problem."
            />
          </RevealItem>

          <RevealGroup
            nested
            stagger={100}
            className="grid w-full gap-2 md:grid-cols-2 xl:grid-cols-4"
          >
            {symptoms.map((symptom) => (
              <RevealItem key={symptom.id}>
                <SymptomCard symptom={symptom} />
              </RevealItem>
            ))}
          </RevealGroup>

          <RevealItem>
            <div className="mx-auto flex max-w-xl flex-col items-center gap-8">
              <div className="space-y-4">
                <h3 className="font-body text-xl text-muted-dark">The Reality:</h3>
                <p className="font-body text-base font-light leading-5 text-primary/85">
                  After age 30, testosterone levels drop by about 1% to 2% every
                  year. You aren&apos;t lazy; you&apos;re just running on empty.
                  Okes is here to refill the tank.
                </p>
              </div>
              <Button variant="primary-dark" showDot>
                Take 2-Minute Quiz
              </Button>
            </div>
          </RevealItem>
        </RevealGroup>
      </Container>
    </Section>
  );
}
