import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { formatINR } from "@/content/courses";
import { getCourse, getCourses, getSite, getTestimonials } from "@/lib/data";
import { siteUrl, whatsappLink } from "@/lib/site";
import { PriceLabel, TestimonialCard } from "@/components/cards";
import { EnquiryForm } from "@/components/enquiry-form";
import { CheckList, Container, Eyebrow, Section, SectionHeading, buttonClass } from "@/components/ui";

export async function generateStaticParams() {
  return (await getCourses()).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const course = await getCourse((await params).slug);
  if (!course) return {};
  return { title: course.title, description: course.summary };
}

export default async function CoursePage({ params }: PageProps<"/courses/[slug]">) {
  const course = await getCourse((await params).slug);
  if (!course) notFound();
  const [site, courses, testimonials] = await Promise.all([getSite(), getCourses(), getTestimonials()]);

  const related = testimonials.filter((t) => t.paper === course.paper).slice(0, 2);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.summary,
    provider: { "@type": "Organization", name: site.name, sameAs: siteUrl },
    ...(course.price != null && {
      offers: { "@type": "Offer", price: course.price, priceCurrency: "INR", category: "Paid" },
    }),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="border-b border-line">
        <Container className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1fr_340px]">
          <div>
            <Eyebrow>{course.paper === "Mock" ? "Evaluation" : `ACCA ${course.paper}`}</Eyebrow>
            <h1 className="font-display rise mt-4 text-5xl leading-[1.02] sm:text-6xl">{course.title}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">{course.summary}</p>
            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 text-sm">
              <Meta label="Duration" value={course.duration} />
              <Meta label="Format" value={course.format} />
              <Meta label="Sittings" value={course.sittings.join(", ")} />
              <Meta label="Language" value="English" />
            </dl>
          </div>

          {/* Purchase box */}
          <aside className="h-fit rounded-3xl border border-line p-7 lg:sticky lg:top-24">
            <p className="text-sm text-muted">Course fee</p>
            <p className="font-display mt-1 text-4xl">
              <PriceLabel course={course} />
            </p>
            {course.installmentPlans.length > 0 && (
              <ul className="mt-4 space-y-1 text-sm text-muted">
                {course.installmentPlans.map((p) => (
                  <li key={p.name}>
                    {p.name}: {p.parts.map((x) => formatINR(x.amount)).join(" + ")}
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-6 space-y-3">
              {/* Phase 5: "Enrol now" opens Razorpay checkout with plan + sitting selection. */}
              <a href="#enquire" className={buttonClass("primary", "w-full")}>
                {course.price == null ? "Enquire now" : "Enrol now"}
              </a>
              <a
                href={whatsappLink(site.whatsapp, `Hi Dileep, I'm interested in the ${course.title}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass("secondary", "w-full")}
              >
                Ask on WhatsApp
              </a>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted">Pay in full or in instalments. Secure payments by Razorpay.</p>
          </aside>
        </Container>
      </div>

      <Section>
        <Container className="grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-4xl">What’s included</h2>
            <div className="mt-6">
              <CheckList items={course.includes} />
            </div>
          </div>
          <div>
            <h2 className="font-display text-4xl">How it works</h2>
            <ol className="mt-6 space-y-6">
              {course.structure.map((s, i) => (
                <li key={s.title} className="flex gap-5">
                  <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="font-medium">{s.title}</p>
                    <p className="mt-1 leading-relaxed text-muted">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      {related.length > 0 && (
        <Section className="bg-subtle">
          <Container>
            <SectionHeading eyebrow="Students" title="From students who took this course" />
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {related.map((t) => (
                <TestimonialCard key={t.name} t={{ ...t }} />
              ))}
            </div>
          </Container>
        </Section>
      )}

      {course.faqs.length > 0 && (
        <Section>
          <Container className="max-w-3xl">
            <h2 className="font-display text-4xl">Questions</h2>
            <div className="mt-6 divide-y divide-line border-y border-line">
              {course.faqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between font-medium [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="text-muted transition-transform group-open:rotate-45" aria-hidden>+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </Container>
        </Section>
      )}

      <Section id="enquire" className="border-t border-line">
        <Container className="max-w-xl">
          <SectionHeading title="Enquire about this course" intro="Leave your details and Dileep will get back to you on WhatsApp." />
          <div className="mt-8">
            <EnquiryForm courses={courses} defaultCourse={course.slug} page={`/courses/${course.slug}`} />
          </div>
        </Container>
      </Section>
    </>
  );
}

function Meta({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-muted">{label}</dt>
      <dd className="mt-0.5 font-medium">{value}</dd>
    </div>
  );
}
