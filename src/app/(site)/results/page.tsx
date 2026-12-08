import type { Metadata } from "next";
import { getTestimonials } from "@/lib/data";
import { TestimonialCard } from "@/components/cards";
import { ButtonLink, Container, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Results & Reviews",
  description: "Reviews and results from ACCA students who studied SBL with Finance Terrain.",
};

export default async function ResultsPage() {
  const testimonials = await getTestimonials();
  return (
    <>
      <PageHeader eyebrow="Results" title="Students who put in the work, and passed" intro="Reviews from students who studied with Dileep." />
      <Section>
        <Container>
          <div className="grid gap-5 md:grid-cols-2">
            {testimonials.map((t) => (
              <TestimonialCard key={t.name} t={t} />
            ))}
          </div>
          <div className="mt-14 text-center">
            <ButtonLink href="/courses">Start your preparation</ButtonLink>
          </div>
        </Container>
      </Section>
    </>
  );
}
