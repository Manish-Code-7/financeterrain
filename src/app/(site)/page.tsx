import Link from "next/link";
import { whatsappLink } from "@/lib/site";
import { getCourses, getPosts, getSite, getTestimonials } from "@/lib/data";
import { CourseCard, PriceLabel, TestimonialCard } from "@/components/cards";
import { HeroVisual } from "@/components/hero-visual";
import { ButtonLink, Container, Eyebrow, Section, SectionHeading, buttonClass } from "@/components/ui";

const stats = [
  { value: "1:1", label: "Zoom review of every mock" },
  { value: "24/7", label: "WhatsApp doubt support" },
  { value: "10+", label: "Marked questions per course" },
  { value: "3", label: "Papers: SBL · SBR · APM" },
];

const reasons = [
  { title: "SBL specialist", body: "Focused on the professional-level papers, with SBL at the centre of everything.", icon: "target" },
  { title: "Answer-writing first", body: "Knowledge isn't enough. Learn to apply it in writing the way the examiner wants.", icon: "pen" },
  { title: "1:1 mock reviews", body: "Every mock is marked in detail, then reviewed with you over Zoom.", icon: "video" },
  { title: "24/7 WhatsApp", body: "Stuck at midnight? Send your doubt and get a quick, personal reply.", icon: "chat" },
  { title: "Real examples", body: "Concepts explained with pictures and business cases you'll remember.", icon: "spark" },
  { title: "Pay in instalments", body: "Pay in full or split the fee. Whatever works for you.", icon: "card" },
] as const;

const steps = [
  { title: "Learn the concepts", body: "Short, picture-based videos on the learning platform. Study at your own pace." },
  { title: "Watch questions solved", body: "See how Dileep plans, structures and times a real exam answer." },
  { title: "Write & get marked", body: "Attempt homework questions. Get detailed written feedback on each one." },
  { title: "Mock + 1:1 review", body: "Sit full mocks under exam conditions and go through every mark together." },
];

const faqs = [
  { q: "Who are the courses for?", a: "ACCA students preparing for SBL, SBR or APM, whether it's your first attempt or a resit." },
  { q: "Are classes live or recorded?", a: "Both. Concept lessons are recorded so you can study any time, with live and 1:1 sessions for question practice and mock reviews." },
  { q: "Can I pay in instalments?", a: "Yes. Choose an instalment plan when you enrol and pay the rest through secure Razorpay links on set dates." },
  { q: "Can I just get my mock marked?", a: "Yes. Mock and past paper evaluation is available on its own, with a 1:1 review call." },
];

export default async function HomePage() {
  const [site, courses, testimonials, posts] = await Promise.all([getSite(), getCourses(), getTestimonials(), getPosts()]);
  const [featured, ...others] = [...courses].sort((a, b) => Number(!!b.popular) - Number(!!a.popular));

  return (
    <>
      {/* ───────── Hero ───────── */}
      <div className="relative overflow-hidden">
        <div className="bg-dots absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)]" aria-hidden />
        <div className="absolute -right-40 -top-40 size-[520px] rounded-full bg-accent-soft blur-3xl" aria-hidden />
        <Container className="relative grid items-center gap-16 pt-16 pb-24 sm:pt-24 lg:grid-cols-[1.1fr_1fr] lg:pb-32">
          <div>
            <span className="rise inline-flex items-center gap-2 rounded-full border border-line bg-background px-3 py-1 text-xs text-muted">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-50" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              {site.enrollmentBadge}
            </span>
            <h1 className="font-display rise rise-1 mt-7 text-6xl leading-[0.98] sm:text-7xl">
              Pass ACCA SBL <span className="italic text-accent">with clarity,</span> not guesswork.
            </h1>
            <p className="rise rise-2 mt-7 max-w-lg text-lg leading-relaxed text-muted">
              Online classes for SBL, SBR and APM by {site.tutor}. Learn what the examiner wants, then practise until it shows in every answer.
            </p>
            <div className="rise rise-3 mt-10 flex flex-wrap items-center gap-3">
              <ButtonLink href="/courses">
                Explore courses <span aria-hidden>→</span>
              </ButtonLink>
              <a href={whatsappLink(site.whatsapp)} target="_blank" rel="noopener noreferrer" className={buttonClass("secondary")}>
                WhatsApp Dileep
              </a>
            </div>
            <div className="rise rise-3 mt-10 flex items-center gap-4">
              <div className="flex -space-x-2">
                {testimonials.map((t) => (
                  <span key={t.name} className="flex size-9 items-center justify-center rounded-full border-2 border-background bg-foreground text-[11px] font-medium text-background">
                    {t.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                  </span>
                ))}
              </div>
              <p className="text-sm text-muted">
                <span className="text-accent">★★★★★</span> Loved by SBL students
              </p>
            </div>
          </div>
          <div className="rise rise-2">
            <HeroVisual />
          </div>
        </Container>
      </div>

      {/* ───────── Stats strip ───────── */}
      <div className="border-y border-line bg-subtle">
        <Container className="grid grid-cols-2 divide-line py-10 lg:grid-cols-4 lg:divide-x">
          {stats.map((s) => (
            <div key={s.label} className="px-2 py-4 text-center lg:px-6">
              <p className="font-display text-5xl">{s.value}</p>
              <p className="mt-2 text-sm text-muted">{s.label}</p>
            </div>
          ))}
        </Container>
      </div>

      {/* ───────── Courses ───────── */}
      <Section>
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Courses" title="Pick the support you need" intro="Full courses for each paper, or get your mock marked on its own." />
            <ButtonLink href="/courses" variant="ghost">All courses →</ButtonLink>
          </div>

          {/* Featured course: wide card, text left / included panel right */}
          <div
            className="reveal relative mt-14 grid overflow-hidden rounded-[2rem] bg-foreground text-background lg:grid-cols-[1.15fr_1fr]"
            style={{ backgroundImage: "radial-gradient(60% 80% at 100% 100%, rgba(31,77,58,0.55), transparent 70%)" }}
          >
            <div className="flex flex-col p-8 sm:p-12">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#8fd1b0] px-3 py-1 text-xs font-medium text-foreground">Most popular</span>
                <span className="rounded-full border border-background/20 px-3 py-1 text-xs text-background/80">
                  ACCA {featured.paper}
                </span>
              </div>
              <h3 className="font-display mt-8 text-5xl leading-none sm:text-6xl">{featured.title}</h3>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-background/70">{featured.summary}</p>

              <dl className="mt-8 grid max-w-md grid-cols-3 gap-4 border-y border-background/15 py-5 text-sm">
                <div>
                  <dt className="text-background/50">Duration</dt>
                  <dd className="mt-1 font-medium">{featured.duration}</dd>
                </div>
                <div>
                  <dt className="text-background/50">Format</dt>
                  <dd className="mt-1 font-medium">{featured.format}</dd>
                </div>
                <div>
                  <dt className="text-background/50">Fee</dt>
                  <dd className="mt-1 font-medium [&_span]:text-background">
                    <PriceLabel course={featured} />
                  </dd>
                </div>
              </dl>

              <div className="mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-10">
                <ButtonLink href={`/courses/${featured.slug}`} className="bg-background text-foreground hover:bg-[#8fd1b0] hover:text-foreground">
                  View course <span aria-hidden>→</span>
                </ButtonLink>
                <a
                  href={whatsappLink(site.whatsapp, `Hi Dileep, I'm interested in the ${featured.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClass("secondary", "border-background/25 bg-transparent text-background hover:border-background")}
                >
                  Ask a question
                </a>
              </div>
            </div>

            <div className="m-3 rounded-[1.5rem] border border-background/10 bg-background/[0.04] p-7 sm:m-4 sm:p-9">
              <p className="text-xs uppercase tracking-[0.18em] text-[#8fd1b0]">What’s included</p>
              <ul className="mt-6 divide-y divide-background/10">
                {featured.includes.map((item, i) => (
                  <li key={item} className="flex gap-4 py-3.5 text-[15px] leading-snug text-background/85 first:pt-0 last:pb-0">
                    <span className="font-mono text-xs leading-6 text-[#8fd1b0]">{String(i + 1).padStart(2, "0")}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Remaining courses: even row */}
          <div className={`mt-5 grid gap-5 md:grid-cols-2 ${others.length >= 3 ? "lg:grid-cols-3" : ""}`}>
            {others.map((c) => (
              <div key={c.slug} className="reveal [&>a]:h-full">
                <CourseCard course={c} />
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ───────── How it works ───────── */}
      <Section className="bg-subtle">
        <Container>
          <SectionHeading eyebrow="How it works" title="From concepts to confident answers" />
          <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
            <div className="absolute left-0 right-0 top-5 hidden h-px bg-line md:block" aria-hidden />
            {steps.map((s, i) => (
              <li key={s.title} className="reveal relative">
                <span className="relative flex size-10 items-center justify-center rounded-full border border-line bg-background font-mono text-sm text-accent">
                  {i + 1}
                </span>
                <h3 className="mt-6 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* ───────── Why ───────── */}
      <Section>
        <Container>
          <SectionHeading eyebrow="Why Finance Terrain" title="Small classes. Personal feedback. Exam focus." />
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r) => (
              <div key={r.title} className="reveal bg-background p-8 transition-colors hover:bg-subtle">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                  <Icon name={r.icon} />
                </span>
                <h3 className="mt-6 text-lg font-semibold">{r.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{r.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* ───────── Mentor ───────── */}
      <Section className="border-t border-line">
        <Container className="grid items-center gap-14 lg:grid-cols-[0.8fr_1fr]">
          <div className="reveal relative mx-auto w-full max-w-sm">
            {/* Replace with Dileep's photo when it arrives */}
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] sm:aspect-[4/5] bg-gradient-to-br from-accent-soft via-subtle to-line">
              <span className="font-display absolute inset-0 flex items-center justify-center text-[7rem] text-accent/25 sm:text-[9rem]">DC</span>
            </div>
            <div className="absolute -bottom-6 right-4 rounded-2xl sm:-right-4 border border-line bg-background px-5 py-4 shadow-lg">
              <p className="font-display text-3xl">SBL</p>
              <p className="text-xs text-muted">specialist tutor</p>
            </div>
          </div>
          <div className="reveal">
            <Eyebrow>Your tutor</Eyebrow>
            <blockquote className="font-display mt-5 text-4xl leading-[1.12] sm:text-5xl">
              “Exam success doesn’t come from knowledge alone. It comes from knowing how to <span className="italic text-accent">apply it in writing.</span>”
            </blockquote>
            <p className="mt-6 font-medium">{site.tutor}</p>
            <p className="text-sm text-muted">Founder, Finance Terrain · ACCA SBL, SBR & APM tutor</p>
            <ButtonLink href="/about" variant="secondary" className="mt-8">More about Dileep</ButtonLink>
          </div>
        </Container>
      </Section>

      {/* ───────── Testimonials (marquee) ───────── */}
      <Section className="overflow-hidden bg-subtle">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="Results" title="What students say" />
            <ButtonLink href="/results" variant="ghost">All results →</ButtonLink>
          </div>
        </Container>
        <div className="mt-14 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="marquee flex w-max gap-5">
            {[...testimonials, ...testimonials].map((t, i) => (
              <div key={i} className="w-[340px] shrink-0 sm:w-[400px] [&_figure]:bg-background" aria-hidden={i >= testimonials.length}>
                <TestimonialCard t={t} />
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* ───────── Blog + FAQ ───────── */}
      <Section>
        <Container className="grid gap-16 lg:grid-cols-2">
          <div>
            <Eyebrow>From the blog</Eyebrow>
            <h2 className="font-display mt-3 text-4xl">Exam technique, explained</h2>
            <div className="mt-8 space-y-4">
              {posts.slice(0, 3).map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="group block rounded-3xl border border-line p-6 transition-colors hover:border-foreground">
                  <p className="text-xs uppercase tracking-wider text-accent">{p.category}</p>
                  <p className="mt-2 text-lg font-medium">{p.title}</p>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{p.excerpt}</p>
                  <p className="mt-4 text-sm">
                    Read article <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                  </p>
                </Link>
              ))}
            </div>
          </div>
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="font-display mt-3 text-4xl">Good questions</h2>
            <div className="mt-8 divide-y divide-line border-y border-line">
              {faqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-transform group-open:rotate-45" aria-hidden>+</span>
                  </summary>
                  <p className="mt-3 pr-10 leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* ───────── CTA ───────── */}
      <Container className="pb-24">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-foreground px-6 py-20 text-center text-background sm:px-16">
          <div className="absolute -left-20 -top-20 size-72 rounded-full bg-accent opacity-50 blur-3xl" aria-hidden />
          <div className="absolute -bottom-24 -right-10 size-72 rounded-full bg-accent opacity-30 blur-3xl" aria-hidden />
          <p className="relative text-xs uppercase tracking-[0.18em] text-[#8fd1b0]">Next sitting</p>
          <h2 className="font-display relative mx-auto mt-5 max-w-2xl text-5xl leading-[1.05] sm:text-6xl">
            Sitting SBL in March or June 2027?
          </h2>
          <p className="relative mx-auto mt-5 max-w-lg text-background/70">Tell Dileep where you are in your preparation and get a plan that fits.</p>
          <div className="relative mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact" className="bg-background text-foreground hover:bg-accent-soft hover:text-foreground">Send an enquiry</ButtonLink>
            <a href={whatsappLink(site.whatsapp)} target="_blank" rel="noopener noreferrer" className={buttonClass("secondary", "border-background/30 bg-transparent text-background hover:border-background")}>
              WhatsApp Dileep
            </a>
          </div>
        </div>
      </Container>
    </>
  );
}

function Icon({ name }: { name: (typeof reasons)[number]["icon"] }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const paths: Record<typeof name, React.ReactNode> = {
    target: <><circle cx="12" cy="12" r="8" {...p} /><circle cx="12" cy="12" r="4" {...p} /><circle cx="12" cy="12" r="0.5" {...p} /></>,
    pen: <path d="M4 20l4-1 10.5-10.5a2.1 2.1 0 0 0-3-3L5 16l-1 4zM14 7l3 3" {...p} />,
    video: <><rect x="3" y="6" width="13" height="12" rx="2" {...p} /><path d="M16 10.5l5-3v9l-5-3" {...p} /></>,
    chat: <path d="M4 18.5V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H8l-4 2.5zM8 9h8M8 12h5" {...p} />,
    spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18" {...p} />,
    card: <><rect x="3" y="5" width="18" height="14" rx="2" {...p} /><path d="M3 10h18M7 15h4" {...p} /></>,
  };
  return <svg viewBox="0 0 24 24" className="size-5">{paths[name]}</svg>;
}
