import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { RevealGroup, RevealItem } from "@/components/motion/RevealGroup";
import { StepCard } from "@/components/patterns/StepCard";
import { Button } from "@/components/ui/Button";
import { Divider } from "@/components/ui/Divider";
import { DisplayHeading } from "@/components/ui/Typography";
import { steps } from "@/data/steps";

export function HowItWorksSection() {
  return (
    <Section className="bg-section-alt">
      <Container>
        <RevealGroup className="flex flex-col items-center gap-10 text-center">
          <RevealItem>
            <DisplayHeading className="text-4xl font-medium leading-10">
              How It Works
            </DisplayHeading>
          </RevealItem>
          <RevealItem className="w-full">
            <Divider />
          </RevealItem>
          <RevealGroup
            nested
            stagger={120}
            className="grid w-full gap-8 text-left md:grid-cols-2 xl:grid-cols-3"
          >
            {steps.map((step) => (
              <RevealItem key={step.number}>
                <StepCard
                  number={step.number}
                  title={step.title}
                  description={step.description}
                  lottieSrc={step.lottieSrc}
                />
              </RevealItem>
            ))}
          </RevealGroup>
          <RevealItem>
            <Button variant="primary-dark" showDot>
              Take 2-Minute Quiz
            </Button>
          </RevealItem>
        </RevealGroup>
      </Container>
    </Section>
  );
}
