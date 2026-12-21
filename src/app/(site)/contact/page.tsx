import type { Metadata } from "next";
import { whatsappLink } from "@/lib/site";
import { getCourses, getSite } from "@/lib/data";
import { EnquiryForm } from "@/components/enquiry-form";
import { Container, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Dileep Chandra Nagiri about the ACCA SBL Full Course, Question Practice or SBL Mocks.",
};

export default async function ContactPage() {
  const [site, courses] = await Promise.all([getSite(), getCourses()]);
  return (
    <>
      <PageHeader eyebrow="Contact" title="Let’s talk about your exam" intro="Send an enquiry or message Dileep directly on WhatsApp." />
      <Section>
        <Container className="grid gap-16 lg:grid-cols-[1fr_320px]">
          <div className="max-w-xl">
            <EnquiryForm courses={courses} page="/contact" />
          </div>
          <dl className="space-y-8 text-sm">
            <Item label="WhatsApp / phone">
              <a href={whatsappLink(site.whatsapp)} target="_blank" rel="noopener noreferrer" className="hover:text-accent">{site.phone}</a>
            </Item>
            <Item label="Email">
              <a href={`mailto:${site.email}`} className="hover:text-accent">{site.email}</a>
            </Item>
            <Item label="Instagram">
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-accent">@finance.terrain</a>
            </Item>
            <Item label="Office">{site.address}</Item>
          </dl>
        </Container>
      </Section>
    </>
  );
}

function Item({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-muted">{label}</dt>
      <dd className="mt-1 text-base">{children}</dd>
    </div>
  );
}
