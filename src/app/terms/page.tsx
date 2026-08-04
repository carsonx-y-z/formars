import type { Metadata } from "next";
import { TermsOfServiceContent } from "@/components/policies/TermsOfServiceContent";
import { PolicyLayout } from "@/components/layout/PolicyLayout";

export const metadata: Metadata = {
  title: "Terms of Service | Okes",
  description:
    "Terms of Service for Okes telehealth and wellness services.",
};

export default function TermsPage() {
  return (
    <PolicyLayout title="Terms of Service">
      <TermsOfServiceContent />
    </PolicyLayout>
  );
}
