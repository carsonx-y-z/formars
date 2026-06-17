import { PolicySection } from "@/components/layout/PolicyLayout";

const supportEmail = "support@formars.care";

export function ShippingPolicyContent() {
  return (
    <>
      <PolicySection id="purchase-options" title="1. Purchase & Shipment Options">
        <p>
          Orders placed through ForMars LLC may be purchased as either a one-time
          shipment or a subscription plan, depending on the option selected at
          checkout. Subscription plans include recurring shipments, while one-time
          purchases include a single shipment only. All orders are subject to
          provider approval. Any additional medication outside of a selected
          subscription requires a new consultation, new approval, and a separate
          purchase.
        </p>
      </PolicySection>

      <PolicySection id="shipping-costs" title="2. Shipping Costs">
        <p>
          Shipping is included in the total price of your purchase. There are no
          additional shipping fees for standard delivery associated with your
          orders.
        </p>
      </PolicySection>

      <PolicySection id="processing" title="3. Order Processing & Delivery Method">
        <p>
          Once your consultation is approved and the pharmacy prepares your
          prescription, your medication typically ships within 1–2 business days
          after your clinician has reviewed your application. All shipments are
          sent via two-day air service to support timely delivery and proper
          handling. Tracking details are provided by email when the shipment
          departs.
        </p>
      </PolicySection>

      <PolicySection id="locations" title="4. Shipping Locations">
        <p>ForMars LLC delivers to all 50 U.S. states.</p>
        <p>We do not ship to:</p>
        <ul className="list-disc space-y-2 pl-6">
          <li>P.O. boxes</li>
          <li>APO/FPO addresses</li>
          <li>International destinations</li>
        </ul>
        <p>
          Please ensure a valid residential or business address is provided at
          checkout.
        </p>
      </PolicySection>

      <PolicySection id="packaging" title="5. Discreet Packaging">
        <p>
          Medications are shipped in plain, unmarked packaging designed to protect
          your privacy. Shipping labels and return information do not disclose the
          contents or nature of the shipment.
        </p>
      </PolicySection>

      <PolicySection id="temperature" title="6. Temperature-Controlled Shipping">
        <p>
          Certain compounded medications require refrigeration. To maintain proper
          storage conditions, medications are shipped in insulated,
          temperature-controlled packaging with ice packs. Upon delivery,
          medications should be refrigerated promptly according to the provided
          instructions.
        </p>
      </PolicySection>

      <PolicySection id="tracking" title="7. Shipment Tracking">
        <p>
          Once your order ships, you will receive an email with tracking
          information. Tracking allows you to monitor delivery progress and
          estimated arrival.
        </p>
      </PolicySection>

      <PolicySection id="delivery-issues" title="8. Delivery Issues">
        <p>
          If your shipment is delayed, damaged, lost, or stolen during transit,
          please contact support as soon as possible. When appropriate, we will
          work with the carrier to resolve the issue or arrange a replacement
          related to that specific order.
        </p>
      </PolicySection>

      <PolicySection id="undeliverable" title="9. Undeliverable or Refused Packages">
        <p>
          If a shipment is returned due to an incorrect address or refusal of
          delivery, additional shipping charges may apply. Please verify your
          shipping information before completing your purchase.
        </p>
      </PolicySection>

      <PolicySection id="signature" title="10. Signature Requirements">
        <p>
          Some shipments may require a signature at delivery based on carrier or
          security requirements. If you are unavailable to sign, you may be able
          to coordinate a carrier hold or pickup.
        </p>
      </PolicySection>

      <PolicySection id="contact" title="11. Contact Information">
        <p>For questions regarding shipping, delivery, or tracking:</p>
        <p>
          Email:{" "}
          <a
            href={`mailto:${supportEmail}`}
            className="text-primary underline underline-offset-4"
          >
            {supportEmail}
          </a>
        </p>
        <p>Available: 8 am EST – 8 pm EST</p>
      </PolicySection>
    </>
  );
}
