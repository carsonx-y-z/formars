import type { Metadata } from "next";
import { RefundPolicyContent } from "@/components/policies/RefundPolicyContent";
import { PolicyLayout } from "@/components/layout/PolicyLayout";

export const metadata: Metadata = {
  title: "Refund Policy | MARS",
  description: "Refund and return policy for ForMars telehealth services.",
};

export default function RefundPage() {
  return (
    <PolicyLayout title="Refund Policy">
      <RefundPolicyContent />
    </PolicyLayout>
  );
}
