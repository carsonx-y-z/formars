import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { OkesLineIcon, TodayLineIcon } from "@/components/icons/CapabilityLines";
import { Button } from "@/components/ui/Button";

type ReadyToSeeSectionProps = {
  productName: string;
};

export function ReadyToSeeSection({ productName }: ReadyToSeeSectionProps) {
  return (
    <Section className="relative overflow-hidden p-0">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/ready-bg.png')" }}
      />
      <div className="absolute inset-0 bg-black/45" />

      <Container className="relative py-20 text-center text-on-dark md:py-28">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-10">
          <div className="space-y-4">
            <h2 className="font-display text-3xl font-medium uppercase leading-tight tracking-tight sm:text-4xl md:text-[2.5rem]">
              Ready to see what
              <br />
              you&apos;re capable of?
            </h2>
            <p className="font-body text-base font-light leading-5 text-on-dark/85 sm:text-lg">
              Find out if you qualify for Okes {productName} instantly.
            </p>
          </div>

          <div className="grid w-full max-w-3xl gap-4 md:grid-cols-2">
            <div className="flex min-h-[18rem] flex-col rounded-[1.5rem] border border-white/25 bg-black/20 p-6 backdrop-blur-sm sm:min-h-[20rem]">
              <p className="font-body text-base text-on-dark">Today:</p>
              <div className="flex flex-1 items-center justify-center px-2 py-8">
                <TodayLineIcon className="h-auto w-full max-w-[16rem] text-on-dark" />
              </div>
              <p className="font-body text-sm font-light leading-5 text-on-dark/80">
                Decreased focus, stubborn belly fat, and low energy.
              </p>
            </div>

            <div className="flex min-h-[18rem] flex-col rounded-[1.5rem] border border-white/25 bg-black/20 p-6 backdrop-blur-sm sm:min-h-[20rem]">
              <p className="font-body text-base text-on-dark">With Okes:</p>
              <div className="flex flex-1 items-center justify-center px-2 py-4">
                <OkesLineIcon className="h-auto w-full max-w-[16rem] text-on-dark" />
              </div>
              <p className="font-body text-sm font-light leading-5 text-on-dark/80">
                Optimized levels, peak physical performance, and super drive.
              </p>
            </div>
          </div>

          <Button showDot>Get Started</Button>
        </div>
      </Container>
    </Section>
  );
}
