import {
  BenefitIcon,
  type BenefitIconName,
} from "@/components/icons/BenefitIcons";

type BenefitCardProps = {
  label: string;
  icon: BenefitIconName;
};

export function BenefitCard({ label, icon }: BenefitCardProps) {
  const lines = label.split("\n");

  return (
    <article className="flex h-[7.75rem] w-full flex-col items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/5 p-4 text-center backdrop-blur-sm">
      <BenefitIcon name={icon} className="size-6 shrink-0 text-on-dark" />
      <p className="font-body text-base leading-5 text-on-dark">
        {lines.map((line, index) => (
          <span key={line}>
            {line}
            {index < lines.length - 1 ? <br /> : null}
          </span>
        ))}
      </p>
    </article>
  );
}
