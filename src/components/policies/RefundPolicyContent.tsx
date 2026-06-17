import {
  PolicySection,
  PolicyWarning,
} from "@/components/layout/PolicyLayout";

const supportEmail = "support@formars.care";

export function RefundPolicyContent() {
  return (
    <>
      <PolicyWarning>
        <p className="font-display text-base">Important Notice</p>
        <p className="mt-3">
          All products and services are sold as one-time purchases. Prescription
          medications cannot be returned once dispensed or shipped. All medication
          sales are final.
        </p>
      </PolicyWarning>

      <PolicySection id="general-return" title="General Return Policy">
        <p>
          We provide telehealth services and access to prescription medications.
          Because of health and safety regulations, we do not accept returns of
          medications once they have been dispensed or shipped. If your medical
          questionnaire is approved by a licensed provider and you decide to
          cancel, you will be charged $100 for the medical review. Once a
          medication leaves our facility, we cannot verify how it has been stored
          or handled.
        </p>
      </PolicySection>

      <PolicySection id="refund-requests" title="Refund Requests">
        <p>
          Refunds are not guaranteed. Refunds are only reviewed in limited
          situations. To request a refund review, please email us at{" "}
          <a
            href={`mailto:${supportEmail}`}
            className="text-primary underline underline-offset-4"
          >
            {supportEmail}
          </a>
          . You must include your order number, purchase date, and a clear
          explanation of the issue. Supporting documentation may be required. All
          requests are reviewed within five to seven business days. If approved,
          refunds are issued to the original payment method within ten to
          fourteen business days.
        </p>
      </PolicySection>

      <PolicySection id="damaged-medications" title="Damaged or Defective Medications">
        <p>
          If your medication arrives damaged or defective, you must email us at{" "}
          <a
            href={`mailto:${supportEmail}`}
            className="text-primary underline underline-offset-4"
          >
            {supportEmail}
          </a>{" "}
          within forty-eight hours of delivery. Photos of the medication and
          original packaging are required. If the issue is confirmed, we will send
          a replacement at no additional cost. Refunds are only issued if a
          replacement is not possible.
        </p>
      </PolicySection>

      <PolicySection id="cancellations" title="Order Cancellations">
        <p>
          Orders may be canceled only before the medication has been dispensed or
          shipped. Once a medication has been dispensed or shipped, the order
          cannot be canceled. To request a cancellation before shipment, please
          email us immediately at{" "}
          <a
            href={`mailto:${supportEmail}`}
            className="text-primary underline underline-offset-4"
          >
            {supportEmail}
          </a>
          . If the order is successfully canceled before shipping, a full refund
          will be issued within five to seven business days.
        </p>
      </PolicySection>

      <PolicySection id="non-refundable" title="Non-Refundable Items">
        <p>Telehealth consultation fees are non-refundable. This includes cases where a medication is not prescribed. Prescription medications are non-refundable once dispensed, shipped, opened, or used. Orders canceled after shipment are non-refundable. All fulfilled one-time purchases are final.</p>
      </PolicySection>

      <PolicySection id="shipping-errors" title="Shipping Errors">
        <p>
          If you receive the wrong medication or an incorrect order, please email
          us at{" "}
          <a
            href={`mailto:${supportEmail}`}
            className="text-primary underline underline-offset-4"
          >
            {supportEmail}
          </a>
          . If confirmed, we will ship the correct medication at no additional
          cost. Instructions will be provided if a return of the incorrect item
          is required.
        </p>
      </PolicySection>

      <PolicySection id="refund-timeline" title="Refund Timeline">
        <p>
          Approved refunds are processed within ten to fourteen business days.
          Refunds are issued to the original payment method. Additional time may
          be required for your bank or card issuer to post the refund. You will
          receive email confirmation once the refund is processed.
        </p>
      </PolicySection>

      <PolicySection id="contact" title="Contact Information">
        <p>
          For questions about orders, refunds, or returns, please email us at{" "}
          <a
            href={`mailto:${supportEmail}`}
            className="text-primary underline underline-offset-4"
          >
            {supportEmail}
          </a>
          . Our support team is available from 8:00 AM to 8:00 PM Eastern Time to
          assist with questions related to your one-time purchase.
        </p>
      </PolicySection>
    </>
  );
}
