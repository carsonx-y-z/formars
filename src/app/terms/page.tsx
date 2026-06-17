import type { Metadata } from "next";
import { TermsOfServiceContent } from "@/components/policies/TermsOfServiceContent";
import { PolicyLayout } from "@/components/layout/PolicyLayout";

export const metadata: Metadata = {
  title: "Terms of Service | MARS",
  description:
    "Terms of Service for ForMars telehealth and wellness services.",
};

export default function TermsPage() {
  return (
    <PolicyLayout title="Terms of Service">
      <TermsOfServiceContent />
    </PolicyLayout>
  );
}
