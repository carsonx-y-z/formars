import { LottieAnimation } from "@/components/ui/LottieAnimation";
import type { Symptom } from "@/data/symptoms";

type SymptomCardProps = {
  symptom: Symptom;
};

export function SymptomCard({ symptom }: SymptomCardProps) {
  return (
    <article className="flex min-h-[450px] flex-col justify-between rounded-[2rem] bg-white p-6 text-left text-primary">
      <h3 className="font-body text-lg leading-5">{symptom.title}</h3>
      <LottieAnimation
        src={symptom.lottieSrc}
        className="h-[220px] w-full"
        fit="contain"
      />
      <p className="max-w-[16rem] font-body text-sm font-light leading-4 text-primary/80">
        {symptom.description}
      </p>
    </article>
  );
}
