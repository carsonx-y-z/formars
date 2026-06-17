"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { RevealGroup, RevealItem } from "@/components/motion/RevealGroup";
import { SectionHeader } from "@/components/patterns/SectionHeader";
import { Button } from "@/components/ui/Button";
import { AnimatedAccordionContent } from "@/components/ui/AnimatedAccordionContent";
import { Divider } from "@/components/ui/Divider";
import { faqItems } from "@/data/faq";

export function FaqSection() {
  return (
    <Section className="bg-page">
      <Container>
        <RevealGroup className="grid gap-12 xl:grid-cols-[minmax(0,52rem)_minmax(0,1fr)]">
          <RevealGroup nested stagger={100} className="space-y-8">
            <RevealItem>
              <SectionHeader title="Frequently Asked Questions" />
            </RevealItem>
            <RevealItem>
              <Divider />
            </RevealItem>
            <RevealItem>
              <Accordion.Root
                type="single"
                collapsible
                className="space-y-3"
              >
                {faqItems.map((item) => (
                  <Accordion.Item
                    key={item.id}
                    value={item.id}
                    className="overflow-hidden rounded-[2rem] bg-white"
                  >
                    <Accordion.Header>
                      <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40">
                        <span className="font-body text-lg leading-5 text-primary">
                          {item.question}
                        </span>
                        <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-dark text-2xl leading-none text-on-dark transition-transform duration-300 ease-out group-data-[state=open]:rotate-45">
                          +
                        </span>
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <AnimatedAccordionContent>
                      <div className="px-6 pb-5">
                        <p className="max-w-2xl font-body text-base font-light leading-5 text-primary/80">
                          {item.answer}
                        </p>
                      </div>
                    </AnimatedAccordionContent>
                  </Accordion.Item>
                ))}
              </Accordion.Root>
            </RevealItem>
          </RevealGroup>

          <RevealItem className="space-y-6 self-start xl:pt-24">
            <div className="space-y-3">
              <h3 className="font-body text-xl text-muted-dark">Still need help?</h3>
              <p className="max-w-md font-body text-base font-light leading-5 text-primary/85">
                Our dedicated support team is available around the clock, 24 hours
                a day, 7 days a week, to assist you with any questions or issues
                you may have.
              </p>
            </div>
            <Button variant="primary-dark" showDot>
              Contact us
            </Button>
          </RevealItem>
        </RevealGroup>
      </Container>
    </Section>
  );
}
