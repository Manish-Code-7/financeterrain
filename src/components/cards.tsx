import Link from "next/link";
import { formatINR, type Course } from "@/content/courses";
import type { Testimonial } from "@/content/testimonials";

export function PriceLabel({ course }: { course: Course }) {
  if (course.price == null) return <span className="text-muted">Enquire for fees</span>;
  return (
    <span>
      {formatINR(course.price)}
      {course.installmentPlans.length > 0 && <span className="text-muted"> · instalments available</span>}
    </span>
  );
}

export function CourseCard({ course }: { course: Course }) {
  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group flex flex-col rounded-3xl border border-line bg-background p-7 transition-all duration-300 hover:-translate-y-1 hover:border-foreground hover:shadow-[0_20px_40px_-24px_rgba(3,43,58,0.28)]"
    >
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent">{course.paper}</span>
        {course.popular && <span className="text-xs text-muted">Most popular</span>}
      </div>
      <h3 className="font-display mt-6 text-3xl">{course.title}</h3>
      <p className="mt-3 flex-1 leading-relaxed text-muted">{course.summary}</p>
      <div className="mt-6 flex items-center justify-between border-t border-line pt-5 text-sm">
        <span className="font-medium"><PriceLabel course={course} /></span>
        <span className="text-muted transition-transform group-hover:translate-x-1" aria-hidden>→</span>
      </div>
      <p className="mt-2 text-xs text-muted">{course.duration} · {course.format}</p>
    </Link>
  );
}

export function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-3xl bg-subtle p-7">
      <div className="mb-4 flex gap-0.5 text-accent" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }, (_, i) => (
          <svg key={i} viewBox="0 0 20 20" className="size-4" fill="currentColor" aria-hidden><path d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6L10 15l-5.4 3 1.2-6L1.3 7.8l6.1-.7z" /></svg>
        ))}
      </div>
      <blockquote className="flex-1 leading-relaxed text-[#23404b]">“{t.quote}”</blockquote>
      <figcaption className="mt-6 flex items-center gap-3 text-sm">
        <span className="flex size-10 items-center justify-center rounded-full bg-foreground text-xs font-medium text-background" aria-hidden>
          {t.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
        </span>
        <span className="flex-1 font-medium">{t.name}</span>
        <span className="text-right text-muted">
          {t.paper}
          {t.mark ? ` · ${t.mark} marks` : ""}
          {t.sitting ? ` · ${t.sitting}` : ""}
        </span>
      </figcaption>
    </figure>
  );
}

/** Course "recipe" as chips joined by plus signs: Lectures + Homework + Mocks */
export function CourseComponents({ items, dark = false }: { items: string[]; dark?: boolean }) {
  if (items.length === 0) return null;
  return (
    <ul className="flex flex-wrap items-center gap-x-1.5 gap-y-2 text-[13px]" aria-label="Course components">
      {items.map((item, i) => (
        <li key={item} className="flex items-center gap-1.5">
          {i > 0 && <span className={dark ? "text-accent-bright" : "text-accent"} aria-hidden>+</span>}
          <span className={dark ? "rounded-full bg-background/10 px-2.5 py-1 text-background/90" : "rounded-full bg-accent-soft px-2.5 py-1 text-foreground"}>
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Compact pricing card (home page and /courses): price, recipe, short checklist, one CTA. */
export function PricingCard({ course, whatsappHref }: { course: Course; whatsappHref: string }) {
  const dark = !!course.popular;
  const soft = dark ? "text-background/65" : "text-muted";
  return (
    <article
      className={`relative flex h-full flex-col rounded-3xl p-6 sm:p-7 ${
        dark ? "bg-foreground text-background shadow-[0_30px_60px_-30px_rgba(3,43,58,0.7)]" : "border border-line bg-background"
      }`}
      style={dark ? { backgroundImage: "radial-gradient(80% 60% at 100% 0%, rgba(0,100,148,0.5), transparent 70%)" } : undefined}
    >
      <div className="flex min-h-7 items-center justify-between gap-3">
        <h3 className="text-lg font-semibold">{course.title}</h3>
        {dark && <span className="shrink-0 rounded-full bg-accent-bright px-2.5 py-0.5 text-[11px] font-medium text-foreground">Most popular</span>}
      </div>

      <p className="mt-3 flex items-baseline gap-1.5">
        {course.price != null ? (
          <>
            <span className="font-display text-[2.75rem] leading-none">{formatINR(course.price)}</span>
            {course.installmentPlans.length > 0 && <span className={`text-xs ${soft}`}>· instalments</span>}
          </>
        ) : (
          <span className="font-display text-3xl">Enquire for fees</span>
        )}
      </p>

      {course.components.length > 0 && (
        <p className={`mt-3 text-[13px] leading-relaxed ${soft}`}>
          {course.components.map((c, i) => (
            <span key={c}>
              {i > 0 && <span className={dark ? "text-accent-bright" : "text-accent"}> + </span>}
              {c}
            </span>
          ))}
        </p>
      )}

      <ul className={`mt-5 flex-1 space-y-2.5 border-t pt-5 text-sm ${dark ? "border-background/15" : "border-line"}`}>
        {course.includes.slice(0, 5).map((item) => (
          <li key={item} className="flex gap-2.5">
            <svg viewBox="0 0 20 20" className={`mt-px size-[18px] shrink-0 ${dark ? "text-accent-bright" : "text-accent"}`} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M5 10.5l3.2 3L15 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className={dark ? "text-background/90" : ""}>{item}</span>
          </li>
        ))}
        {course.includes.length > 5 && <li className={`pl-7 text-xs ${soft}`}>+ {course.includes.length - 5} more</li>}
      </ul>

      <div className="mt-6 flex items-center gap-4">
        <Link
          href={`/courses/${course.slug}`}
          className={`inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
            dark ? "bg-background text-foreground hover:bg-accent-bright" : "bg-foreground text-background hover:bg-accent"
          }`}
        >
          View course <span aria-hidden>→</span>
        </Link>
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={`shrink-0 whitespace-nowrap text-sm font-medium underline-offset-4 hover:underline ${soft}`}>
          Ask Dileep
        </a>
      </div>
    </article>
  );
}
