import type { Metadata } from "next";
import { getCourses, getSite } from "@/lib/data";
import { whatsappLink } from "@/lib/site";
import { PricingCard } from "@/components/cards";
import { Container, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "ACCA SBL Courses: Full Course, Question Practice & Mocks",
  description:
    "ACCA SBL online courses by Dileep Chandra Nagiri: the SBL Full Course, SBL Question Practice and SBL Mocks with pre-seen analysis and 1:1 Zoom review.",
};

export default async function CoursesPage() {
  const [site, courses] = await Promise.all([getSite(), getCourses()]);
  return (
    <>
      <PageHeader
        eyebrow="SBL courses"
        title="Three ways to prepare for SBL"
        intro="Go all in with the full course, sharpen your answers with question practice, or just take the mocks. Every option is built around the pre-seen."
      />
      <Section>
        <Container className="grid gap-5 lg:grid-cols-3">
          {courses.map((c) => (
            <PricingCard key={c.slug} course={c} whatsappHref={whatsappLink(site.whatsapp, `Hi Dileep, I'm interested in the ${c.title}.`)} />
          ))}
        </Container>
      </Section>
    </>
  );
}
