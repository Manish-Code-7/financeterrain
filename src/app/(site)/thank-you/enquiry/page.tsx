import type { Metadata } from "next";
import { whatsappLink } from "@/lib/site";
import { getSite } from "@/lib/data";
import { ButtonLink, Container, buttonClass } from "@/components/ui";

export const metadata: Metadata = {
  title: "Thank you",
  robots: { index: false, follow: false },
};

// Phase 6: fires the Meta Pixel "Lead" event here, deduplicated with the server-side CAPI event.
export default async function EnquiryThankYouPage() {
  const site = await getSite();
  return (
    <Container className="max-w-xl py-28 text-center">
      <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-accent-soft text-accent">
        <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M4 10.5l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <h1 className="mt-6 text-3xl font-semibold tracking-tight">Thanks, your enquiry is in.</h1>
      <p className="mt-4 leading-relaxed text-muted">Dileep will get back to you on WhatsApp shortly. If it’s urgent, message him now.</p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <a href={whatsappLink(site.whatsapp)} target="_blank" rel="noopener noreferrer" className={buttonClass("primary")}>WhatsApp Dileep</a>
        <ButtonLink href="/blog" variant="secondary">Read the blog</ButtonLink>
      </div>
    </Container>
  );
}
