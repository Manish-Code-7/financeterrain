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
      className="group flex flex-col rounded-3xl border border-line bg-background p-7 transition-all duration-300 hover:-translate-y-1 hover:border-foreground hover:shadow-[0_20px_40px_-24px_rgba(0,0,0,0.25)]"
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
      <blockquote className="flex-1 leading-relaxed text-[#2a2a2a]">“{t.quote}”</blockquote>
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
