import type { Metadata } from "next";
import { getSite } from "@/lib/data";
import { ButtonLink, Container, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Dileep Chandra Nagiri",
  description:
    "Dileep Chandra Nagiri is an ACCA Affiliate with 2 years of teaching experience across 10+ universities in Bengaluru, helping students pass ACCA SBL.",
};

const facts = [
  { value: "ACCA", label: "Affiliate" },
  { value: "2 yrs", label: "Teaching experience" },
  { value: "10+", label: "Universities in Bengaluru" },
  { value: "10–80", label: "Students per batch" },
];

export default async function AboutPage() {
  const site = await getSite();
  const first = site.tutor.split(" ")[0];
  return (
    <>
      <PageHeader eyebrow="About me" title={`Hi, I’m ${first}.`} intro="Let me help you on your ACCA exam success journey." />
      <Section>
        <Container className="grid gap-14 lg:grid-cols-[320px_1fr]">
          <div>
            {/* Replace with Dileep's photo when it arrives */}
            <div
              className="relative flex aspect-[4/5] w-full max-w-[320px] items-center justify-center overflow-hidden rounded-[2rem] bg-foreground"
              style={{ backgroundImage: "radial-gradient(70% 70% at 100% 0%, rgba(0,100,148,0.6), transparent 70%)" }}
              role="img"
              aria-label={`Photo of ${site.tutor} (coming soon)`}
            >
              <span className="font-display text-[7rem] text-background/25">DC</span>
            </div>
            <dl className="mt-6 grid max-w-[320px] grid-cols-2 gap-3">
              {facts.map((f) => (
                <div key={f.label} className="rounded-2xl border border-line p-4">
                  <dt className="font-display text-3xl">{f.value}</dt>
                  <dd className="mt-1 text-xs text-muted">{f.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="max-w-2xl">
            <ul className="space-y-6">
              {[
                <>I’m an <strong>ACCA Affiliate</strong> with <strong>2 years of teaching experience</strong>.</>,
                <>I’ve taught in <strong>10+ universities in Bengaluru</strong>, with batches ranging from <strong>10 to 80 students</strong>.</>,
                <>Since I’m someone who has been through the student phase, I understand <strong>precisely where students make mistakes</strong>, and how to fix them.</>,
                <>Let me help you out on your <strong>ACCA exam success journey</strong>.</>,
              ].map((line, i) => (
                <li key={i} className="flex gap-5 text-xl leading-relaxed text-[#23404b]">
                  <span className="mt-1 font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <p className="[&_strong]:font-semibold [&_strong]:text-foreground">{line}</p>
                </li>
              ))}
            </ul>

            <div className="mt-12 rounded-3xl bg-subtle p-7">
              <h2 className="text-lg font-semibold">How I teach SBL</h2>
              <ul className="mt-4 space-y-2 text-muted">
                <li>• Concepts explained with examples, live and recorded</li>
                <li>• Pre-seen analysis and mocks based on the actual pre-seen</li>
                <li>• Homework and past papers marked with detailed feedback</li>
                <li>• 1:1 Zoom reviews and doubts answered on WhatsApp</li>
              </ul>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/courses">See SBL courses</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">Get in touch</ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
