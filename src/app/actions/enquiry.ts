"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { ATTR_COOKIE, fbcFromFbclid, parseAttribution } from "@/lib/attribution";

const EnquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ()-]{8,16}$/, "Please enter a valid phone number"),
  email: z.union([z.literal(""), z.email("Please enter a valid email")]),
  course: z.string().trim().max(100).optional(),
  message: z.string().trim().max(2000).optional(),
  page: z.string().trim().max(300).optional(),
  // Honeypot: real users never fill this.
  company: z.string().max(0).optional(),
});

export type EnquiryState = { errors?: Record<string, string>; ok?: boolean };

export async function submitEnquiry(_prev: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const parsed = EnquirySchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) errors[String(issue.path[0])] ??= issue.message;
    // Silently "succeed" for bots that filled the honeypot.
    if (errors.company) redirect("/thank-you/enquiry");
    return { errors };
  }
  const d = parsed.data;

  const jar = await cookies();
  const attr = parseAttribution(jar.get(ATTR_COOKIE)?.value);
  const course = d.course ? await db.course.findUnique({ where: { slug: d.course }, select: { id: true } }) : null;

  await db.lead.create({
    data: {
      name: d.name,
      phone: d.phone,
      email: d.email || null,
      courseId: course?.id ?? null,
      message: d.message || null,
      page: d.page || null,
      firstUtmSource: attr.first?.source,
      firstUtmMedium: attr.first?.medium,
      firstUtmCampaign: attr.first?.campaign,
      firstUtmContent: attr.first?.content,
      firstUtmTerm: attr.first?.term,
      lastUtmSource: attr.last?.source ?? attr.first?.source,
      lastUtmMedium: attr.last?.medium ?? attr.first?.medium,
      lastUtmCampaign: attr.last?.campaign ?? attr.first?.campaign,
      lastUtmContent: attr.last?.content ?? attr.first?.content,
      lastUtmTerm: attr.last?.term ?? attr.first?.term,
      fbclid: attr.fbclid,
      fbc: jar.get("_fbc")?.value ?? fbcFromFbclid(attr.fbclid),
      fbp: jar.get("_fbp")?.value,
      gclid: attr.gclid,
      landingPage: attr.landingPage,
      referrer: attr.referrer,
    },
  });

  // TODO(Phase 6): send Meta CAPI "Lead" event + email notification to Dileep.
  redirect("/thank-you/enquiry");
}
