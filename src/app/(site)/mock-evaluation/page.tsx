import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCourse, getCourses, getTestimonials } from "@/lib/data";
import { TestimonialCard } from "@/components/cards";
import { EnquiryForm } from "@/components/enquiry-form";
import { CheckList, Container, PageHeader, Section, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "ACCA SBL Mock & Past Paper Evaluation",
  description: "Get your ACCA SBL, SBR or APM mock or past paper marked in detail, with a 1:1 review of your weak areas.",
};

export default async function MockEvaluationPage() {
  const [course, courses, testimonials] = await Promise.all([getCourse("mock-evaluation"), getCourses(), getTestimonials()]);
  if (!course) notFound();
  const proof = testimonials.find((t) => t.mark);

  return (
    <>
      <PageHeader
        eyebrow="Mock evaluation"
        title="Find out exactly where your marks are going"
        intro="Writing mocks only helps when someone shows you what the marker sees. Send your script and get detailed, personal feedback."
      />
      <Section>
        <Container className="grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">What you get</h2>
            <div className="mt-6">
              <CheckList items={course.includes} />
            </div>
            {proof && (
              <div className="mt-12">
                <TestimonialCard t={proof} />
              </div>
            )}
          </div>
          <div id="enquire" className="rounded-3xl border border-line p-7 sm:p-9">
            <SectionHeading title="Book an evaluation" intro="Tell us which paper and sitting. Dileep will reply on WhatsApp with the next steps." />
            <div className="mt-8">
              <EnquiryForm courses={courses} defaultCourse="mock-evaluation" page="/mock-evaluation" />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
