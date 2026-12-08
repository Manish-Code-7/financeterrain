import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      sections={[
        { h: "Courses", p: "Courses are delivered online through the Finance Terrain learning platform, Zoom and WhatsApp. Access details are shared after enrolment." },
        { h: "Fees and instalments", p: "Course fees are shown on each course page. If you choose an instalment plan, each instalment must be paid by its due date. Access may be paused while an instalment is overdue." },
        { h: "Personal use", p: "Course videos, notes and materials are for your personal study only and must not be shared, recorded or resold." },
        { h: "No guarantee of results", p: "We give you the teaching, practice and feedback to prepare well, but exam results depend on your own preparation and performance." },
      ]}
    />
  );
}
