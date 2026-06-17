import type { Metadata } from "next";
import { PrivacyPolicyContent } from "@/components/policies/PrivacyPolicyContent";
import { PolicyLayout } from "@/components/layout/PolicyLayout";

export const metadata: Metadata = {
  title: "Privacy Policy | MARS",
  description:
    "Privacy Policy for ForMars telehealth and wellness services.",
};

export default function PrivacyPage() {
  return (
    <PolicyLayout title="Privacy Policy">
      <PrivacyPolicyContent />
    </PolicyLayout>
  );
}
