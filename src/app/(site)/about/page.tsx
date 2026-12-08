import type { Metadata } from "next";
import { getSite } from "@/lib/data";
import { ButtonLink, Container, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Dileep Chandra",
  description: "Dileep Chandra guides ACCA students through SBL, SBR and APM with a focus on clarity, structure and real-world application.",
};

export default async function AboutPage() {
  const site = await getSite();
  return (
    <>
      <PageHeader eyebrow="About" title={`Hi, I’m ${site.tutor.split(" ")[0]}.`} intro="I help ACCA students pass the professional-level papers, especially SBL, by teaching them how to apply what they know in writing." />
      <Section>
        <Container className="grid gap-14 lg:grid-cols-[280px_1fr]">
          {/* Replace with Dileep's photo when it arrives */}
          <div className="aspect-[4/5] w-full max-w-[280px] rounded-3xl bg-subtle" aria-label="Photo of Dileep Chandra (coming soon)" role="img" />
          <div className="prose-min max-w-2xl text-lg">
            <p>
              I specialise in guiding ACCA students through the professional-level paper SBL, with a focus on clarity, structure and real-world application.
            </p>
            <p>
              I strongly believe that exam success doesn’t come from knowledge alone. It comes from knowing how to apply that knowledge effectively in writing. My teaching is built on examples and practical insight, and on helping students understand exactly what the examiner is looking for.
            </p>
            <h2>How I teach</h2>
            <ul>
              <li>Concepts explained with pictures and real business examples</li>
              <li>Questions solved live, with emphasis on time management, structure and relevance</li>
              <li>Homework and mocks marked with detailed, personal feedback</li>
              <li>1:1 Zoom reviews and 24/7 WhatsApp support</li>
            </ul>
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/courses">See courses</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">Get in touch</ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
