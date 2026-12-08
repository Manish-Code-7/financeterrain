import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      sections={[
        { h: "What we collect", p: "When you send an enquiry or enrol, we collect your name, phone number, email address and the course you are interested in. We also record how you found the site (for example, the advert or link you clicked) using cookies." },
        { h: "How we use it", p: "We use your details to reply to your enquiry, deliver the course you paid for, send payment reminders for instalments, and understand which of our adverts work." },
        { h: "Cookies and advertising", p: "With your consent, we use Meta Pixel and Google Analytics cookies to measure visits and the results of our advertising. You can decline these cookies; the site still works." },
        { h: "Payments", p: "Payments are processed by Razorpay. We do not see or store your card or bank details." },
        { h: "Your rights", p: "You can ask us to see, correct or delete your personal data at any time by contacting us. We handle your data in line with India's Digital Personal Data Protection Act, 2023." },
      ]}
    />
  );
}
