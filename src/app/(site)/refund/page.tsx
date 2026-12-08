import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Refund & Cancellation Policy" };

// DRAFT: Dileep to confirm the actual refund window before launch.
export default function RefundPage() {
  return (
    <LegalPage
      title="Refund & Cancellation Policy"
      sections={[
        { h: "Cancellations", p: "You may cancel within 7 days of enrolment if you have not accessed more than 10% of the course content. Contact us on WhatsApp or email to cancel." },
        { h: "Refunds", p: "Approved refunds are returned to the original payment method within 7–10 working days through Razorpay." },
        { h: "Instalments", p: "If you cancel during an instalment plan, no further instalments are charged. Instalments already paid follow the refund rules above." },
        { h: "Mock evaluations", p: "Once a script has been marked, the evaluation fee is non-refundable." },
      ]}
    />
  );
}
