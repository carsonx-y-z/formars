import type { Metadata } from "next";
import { ShippingPolicyContent } from "@/components/policies/ShippingPolicyContent";
import { PolicyLayout } from "@/components/layout/PolicyLayout";

export const metadata: Metadata = {
  title: "Shipping & Delivery | Okes",
  description:
    "Shipping and delivery information for Okes telehealth orders.",
};

export default function ShippingPage() {
  return (
    <PolicyLayout title="Shipping & Delivery">
      <ShippingPolicyContent />
    </PolicyLayout>
  );
}
