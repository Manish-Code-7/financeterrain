import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { formatINR } from "@/content/courses";
import { getCourse, getCourses, getSite, getTestimonials } from "@/lib/data";
import { siteUrl, whatsappLink } from "@/lib/site";
import { CourseComponents, PriceLabel, TestimonialCard } from "@/components/cards";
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
            {course.components.length > 0 && (
              <div className="mt-6">
                <CourseComponents items={course.components} />
              </div>
            )}
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{course.summary}</p>
            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 text-sm">
              {course.duration && <Meta label="Duration" value={course.duration} />}
              {course.format && <Meta label="Format" value={course.format} />}
              {course.sittings.length > 0 && <Meta label="Sittings" value={course.sittings.join(", ")} />}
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
            <p className="mt-4 text-xs leading-relaxed text-muted">
              {course.installmentPlans.length > 0 ? "Pay in full or in instalments. " : ""}Questions before you enrol? Message Dileep on WhatsApp.
            </p>
          </aside>
        </Container>
      </div>

      {/* What's included + pictures (per Dileep's layout) */}
      <Section>
        <Container className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 className="font-display text-4xl">What’s included</h2>
            <div className="mt-6">
              <CheckList items={course.includes} />
            </div>
          </div>
          <CoursePictures title={course.title} images={course.images} components={course.components} />
        </Container>
      </Section>

      <Section className="bg-subtle">
        <Container>
          <SectionHeading eyebrow="How it works" title="Your path through the course" />
          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {course.structure.map((s, i) => (
              <li key={s.title} className="reveal rounded-3xl border border-line bg-background p-7">
                <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-4 text-lg font-semibold">{s.title}</p>
                <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {related.length > 0 && (
        <Section>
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

/** Picture area: Dileep's photos when added in the admin, otherwise a branded panel of the course parts. */
function CoursePictures({ title, images, components }: { title: string; images: string[]; components: string[] }) {
  if (images.length > 0) {
    const [first, ...rest] = images;
    return (
      <div className="grid gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element -- admin-managed remote images */}
        <img src={first} alt={title} className="aspect-[4/3] w-full rounded-[2rem] object-cover" />
        {rest.length > 0 && (
          <div className="grid grid-cols-3 gap-3">
            {rest.slice(0, 3).map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element -- admin-managed remote images
              <img key={src} src={src} alt={`${title} ${i + 2}`} loading="lazy" className="aspect-square w-full rounded-2xl object-cover" />
            ))}
          </div>
        )}
      </div>
    );
  }
  return (
    <div
      className="relative overflow-hidden rounded-[2rem] bg-foreground p-8 text-background sm:p-10"
      style={{ backgroundImage: "radial-gradient(70% 70% at 100% 0%, rgba(0,100,148,0.6), transparent 70%)" }}
      aria-label={`${title} at a glance`}
    >
      <p className="text-xs uppercase tracking-[0.18em] text-accent-bright">At a glance</p>
      <p className="font-display mt-4 text-3xl leading-tight sm:text-4xl">{title}</p>
      <ol className="mt-8 space-y-3">
        {components.map((c, i) => (
          <li key={c} className="flex items-center gap-4 rounded-2xl border border-background/10 bg-background/[0.05] px-5 py-4">
            <span className="font-mono text-xs text-accent-bright">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-[15px]">{c}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
