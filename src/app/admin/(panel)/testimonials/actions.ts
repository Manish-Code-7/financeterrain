"use server";

import { revalidatePath, updateTag } from "next/cache";
import { z } from "zod";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { TAGS } from "@/lib/data";

const Input = z.object({
  id: z.string().optional(),
  name: z.string().trim().min(2).max(80),
  paper: z.string().trim().min(2).max(20),
  sitting: z.string().trim().max(40).optional(),
  mark: z.string().trim().regex(/^(\d{1,3})?$/, "Mark must be a number").optional(),
  quote: z.string().trim().min(10, "Quote is too short").max(1500),
  sortOrder: z.coerce.number().int().min(0).max(999).default(0),
  featured: z.literal("on").optional(),
});

export async function saveTestimonial(formData: FormData) {
  await requireUser();
  const d = Input.parse(Object.fromEntries(formData));
  const data = {
    name: d.name,
    paper: d.paper,
    sitting: d.sitting || null,
    mark: d.mark ? Number(d.mark) : null,
    quote: d.quote,
    sortOrder: d.sortOrder,
    featured: d.featured === "on",
  };
  if (d.id) await db.testimonial.update({ where: { id: d.id }, data });
  else await db.testimonial.create({ data });
  updateTag(TAGS.testimonials);
  revalidatePath("/admin/testimonials");
}

export async function deleteTestimonial(formData: FormData) {
  await requireUser();
  await db.testimonial.delete({ where: { id: z.string().parse(formData.get("id")) } });
  updateTag(TAGS.testimonials);
  revalidatePath("/admin/testimonials");
}
