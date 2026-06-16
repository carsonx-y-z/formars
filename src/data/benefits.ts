import type { BenefitIconName } from "@/components/icons/BenefitIcons";

export type Benefit = {
  label: string;
  icon: BenefitIconName;
};

export const benefits: Benefit[] = [
  {
    label: "More energy\nday to day",
    icon: "energy",
  },
  {
    label: "Faster\nrecovery",
    icon: "recovery",
  },
  {
    label: "Sharper mood and\nmental clarity",
    icon: "clarity",
  },
  {
    label: "Restored libido and\nsexual function",
    icon: "libido",
  },
  {
    label: "Easier to build and\nkeep lean muscle",
    icon: "muscle",
  },
  {
    label: "Deeper sleep and\nsteadier wellbeing",
    icon: "sleep",
  },
];
