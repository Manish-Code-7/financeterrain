// Cached reads for the public site. Admin actions call updateTag(...) with the same tags.
import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { db } from "./db";
import { siteDefaults, type SiteSettings, type TrackingSettings, trackingDefaults } from "./site";
import type { Course, InstallmentPlan } from "@/content/courses";
import type { Testimonial } from "@/content/testimonials";
import { socialsDefaults, type SocialsSettings } from "./socials";

export const TAGS = {
  courses: "courses",
  posts: "posts",
  testimonials: "testimonials",
  settings: "settings",
} as const;

// ───────── Courses ─────────

type CourseRow = Awaited<ReturnType<typeof queryCourses>>[number];

function queryCourses() {
  return db.course.findMany({
    where: { published: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    include: { installmentPlans: { where: { active: true } } },
  });
}

function toCourse(row: CourseRow): Course {
  return {
    slug: row.slug,
    paper: row.paper as Course["paper"],
    title: row.title,
    summary: row.summary,
    duration: row.duration,
    format: row.format,
    price: row.price,
    popular: row.popular,
    sittings: row.sittings,
    includes: row.includes,
    // `?? []` guards rows/cache entries read before these columns existed.
    components: row.components ?? [],
    images: row.images ?? [],
    structure: (row.structure ?? []) as Course["structure"],
    faqs: (row.faqs ?? []) as Course["faqs"],
    installmentPlans: row.installmentPlans.map((p) => ({ name: p.name, parts: p.parts as InstallmentPlan["parts"] })),
  };
}

export async function getCourses(): Promise<Course[]> {
  "use cache";
  cacheTag(TAGS.courses);
  cacheLife("days");
  return (await queryCourses()).map(toCourse);
}

export async function getCourse(slug: string) {
  return (await getCourses()).find((c) => c.slug === slug);
}

// ───────── Testimonials ─────────

export async function getTestimonials(): Promise<Testimonial[]> {
  "use cache";
  cacheTag(TAGS.testimonials);
  cacheLife("days");
  const rows = await db.testimonial.findMany({
    where: { featured: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return rows.map((r) => ({
    name: r.name,
    paper: r.paper,
    sitting: r.sitting ?? undefined,
    mark: r.mark ?? undefined,
    quote: r.quote,
  }));
}

// ───────── Blog ─────────

export type PublicPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  html: string;
  coverUrl: string | null;
  seoTitle: string | null;
  seoDesc: string | null;
  noindex: boolean;
  author: string | null;
};

export async function getPosts(): Promise<PublicPost[]> {
  "use cache";
  cacheTag(TAGS.posts);
  cacheLife("hours");
  const rows = await db.post.findMany({
    where: { status: "PUBLISHED", publishedAt: { not: null } },
    orderBy: { publishedAt: "desc" },
    include: { author: { select: { name: true } } },
  });
  return rows.map((r) => ({
    slug: r.slug,
    title: r.title,
    excerpt: r.excerpt,
    category: r.category,
    publishedAt: r.publishedAt!.toISOString(),
    updatedAt: r.updatedAt.toISOString(),
    html: r.html,
    coverUrl: r.coverUrl,
    seoTitle: r.seoTitle,
    seoDesc: r.seoDesc,
    noindex: r.noindex,
    author: r.author?.name ?? null,
  }));
}

export async function getPost(slug: string) {
  return (await getPosts()).find((p) => p.slug === slug);
}

// ───────── Settings ─────────

async function readSetting<T extends object>(key: string, defaults: T): Promise<T> {
  const row = await db.setting.findUnique({ where: { key } });
  return { ...defaults, ...((row?.value as Partial<T> | null) ?? {}) };
}

export async function getSite(): Promise<SiteSettings> {
  "use cache";
  cacheTag(TAGS.settings);
  cacheLife("days");
  return readSetting("site", siteDefaults);
}

export async function getSocials(): Promise<SocialsSettings> {
  "use cache";
  cacheTag(TAGS.settings);
  cacheLife("days");
  return readSetting("socials", socialsDefaults);
}

/** Public title of a YouTube video via oEmbed (no API key). Cached; null if YouTube is unreachable. */
export async function getYouTubeTitle(id: string): Promise<string | null> {
  "use cache";
  cacheLife("days");
  try {
    const res = await fetch(`https://www.youtube.com/oembed?format=json&url=${encodeURIComponent(`https://www.youtube.com/watch?v=${id}`)}`, {
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { title?: string };
    return data.title ?? null;
  } catch {
    return null;
  }
}

export async function getTracking(): Promise<TrackingSettings> {
  "use cache";
  cacheTag(TAGS.settings);
  cacheLife("days");
  return readSetting("tracking", trackingDefaults);
}
