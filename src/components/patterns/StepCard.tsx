import { LottieAnimation } from "@/components/ui/LottieAnimation";

type StepCardProps = {
  number: number;
  title: string;
  description: string;
  lottieSrc: string;
};

export function StepCard({
  number,
  title,
  description,
  lottieSrc,
}: StepCardProps) {
  return (
    <article className="flex flex-col gap-6">
      <LottieAnimation src={lottieSrc} className="h-[220px] w-full" />
      <div className="space-y-3 px-1">
        <h3 className="font-body text-lg leading-5 text-primary">
          {number}. {title}
        </h3>
        <p className="font-body text-sm font-light leading-4 text-primary/80">
          {description}
        </p>
      </div>
    </article>
  );
}
