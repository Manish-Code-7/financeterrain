import type { Metadata } from "next";
import Link from "next/link";
import { getSite } from "@/lib/data";
import { Container, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Free ACCA resources",
  description: "Free ACCA SBL resources from Finance Terrain: articles, exam tips and short videos.",
};

export default async function FreeResourcesPage() {
  const site = await getSite();
  const resources = [
  { title: "SBL professional skills guide", body: "How to earn the professional skills marks, with worked examples.", href: "/blog/understanding-sbl-professional-skills", external: false },
  { title: "Exam tips on Instagram", body: "Short videos on time management, question practice and staying calm in the exam.", href: site.instagram, external: true },
  ];

  return (
    <>
      <PageHeader eyebrow="Free resources" title="Start learning for free" intro="Useful material for your SBL preparation, whether or not you join a course." />
      <Section>
        <Container className="grid gap-5 md:grid-cols-2">
          {resources.map((r) =>
            r.external ? (
              <a key={r.title} href={r.href} target="_blank" rel="noopener noreferrer" className="rounded-3xl border border-line p-7 transition-colors hover:border-foreground">
                <Card {...r} />
              </a>
            ) : (
              <Link key={r.title} href={r.href} className="rounded-3xl border border-line p-7 transition-colors hover:border-foreground">
                <Card {...r} />
              </Link>
            ),
          )}
        </Container>
      </Section>
    </>
  );
}

function Card({ title, body }: { title: string; body: string }) {
  return (
    <>
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mt-2 leading-relaxed text-muted">{body}</p>
      <p className="mt-6 text-sm">Open →</p>
    </>
  );
}
