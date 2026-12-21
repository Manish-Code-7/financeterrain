"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { z } from "zod";
import { FULL_ACCESS, requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { TAGS } from "@/lib/data";
import { slugify } from "@/lib/slug";
import { textToBlocks, textToPlans } from "@/lib/course-format";

export type CourseFormState = { error?: string; savedAt?: number };

const CourseInput = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(3).max(120),
  slug: z.string().trim().max(100).optional(),
  paper: z.enum(["SBL", "SBR", "APM", "Mock"]),
  summary: z.string().trim().min(10, "Summary is too short").max(400),
  duration: z.string().trim().max(60),
  format: z.string().trim().max(60),
  price: z.string().trim().regex(/^\d*$/, "Price must be a whole number in rupees (or empty)"),
  sittings: z.string().max(300),
  includes: z.string().max(4000),
  components: z.string().max(400).default(""),
  images: z.string().max(4000).default(""),
  structure: z.string().max(4000),
  faqs: z.string().max(8000),
  plans: z.string().max(2000),
  sortOrder: z.coerce.number().int().min(0).max(999),
  popular: z.literal("on").optional(),
  published: z.literal("on").optional(),
});

export async function saveCourse(_prev: CourseFormState, formData: FormData): Promise<CourseFormState> {
  await requireUser(FULL_ACCESS);
  const parsed = CourseInput.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const d = parsed.data;

  const { plans, error } = textToPlans(d.plans);
  if (error) return { error };
  const price = d.price ? Number(d.price) : null;
  for (const p of plans) {
    const total = p.parts.reduce((s, x) => s + x.amount, 0);
    if (price != null && total < price) return { error: `"${p.name}" adds up to ₹${total}, less than the course fee ₹${price}.` };
  }
  if (plans.length > 0 && price == null) return { error: "Set a course fee before adding instalment plans." };
  const badImage = d.images.split("\n").map((s) => s.trim()).filter(Boolean).find((u) => !/^(https:\/\/|\/)/.test(u));
  if (badImage) return { error: `Picture URLs must start with https:// or / (check "${badImage.slice(0, 60)}")` };

  const slug = slugify(d.slug || d.title);
  const clash = await db.course.findFirst({ where: { slug, NOT: d.id ? { id: d.id } : undefined }, select: { id: true } });
  if (clash) return { error: `Another course already uses /courses/${slug}` };

  const data = {
    title: d.title,
    slug,
    paper: d.paper,
    summary: d.summary,
    duration: d.duration,
    format: d.format,
    price,
    sittings: d.sittings.split(",").map((s) => s.trim()).filter(Boolean),
    includes: d.includes.split("\n").map((s) => s.trim()).filter(Boolean),
    components: d.components.split(",").map((s) => s.trim()).filter(Boolean),
    images: d.images.split("\n").map((s) => s.trim()).filter(Boolean),
    structure: textToBlocks(d.structure).map((x) => ({ title: x.a, body: x.b })),
    faqs: textToBlocks(d.faqs).map((x) => ({ q: x.a, a: x.b })),
    sortOrder: d.sortOrder,
    popular: d.popular === "on",
    published: d.published === "on",
  };

  const course = await db.$transaction(async (tx) => {
    if (data.popular) await tx.course.updateMany({ where: { popular: true, NOT: d.id ? { id: d.id } : undefined }, data: { popular: false } });
    const c = d.id ? await tx.course.update({ where: { id: d.id }, data }) : await tx.course.create({ data });
    await tx.installmentPlan.deleteMany({ where: { courseId: c.id } });
    if (plans.length) await tx.installmentPlan.createMany({ data: plans.map((p) => ({ courseId: c.id, name: p.name, parts: p.parts })) });
    return c;
  });

  updateTag(TAGS.courses);
  if (!d.id) redirect(`/admin/courses/${course.id}`);
  return { savedAt: Date.now() };
}

export async function deleteCourse(formData: FormData) {
  await requireUser(FULL_ACCESS);
  const id = z.string().min(1).parse(formData.get("id"));
  await db.course.delete({ where: { id } });
  updateTag(TAGS.courses);
  redirect("/admin/courses");
}
