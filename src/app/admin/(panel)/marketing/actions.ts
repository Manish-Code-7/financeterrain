"use server";

import { revalidatePath } from "next/cache";
import { randomBytes } from "node:crypto";
import { z } from "zod";
import { FULL_ACCESS, requireUser } from "@/lib/auth";
import { db } from "@/lib/db";

export type LinkState = { error?: string; code?: string };

const token = z.string().trim().toLowerCase().max(80).regex(/^[a-z0-9._-]*$/, "Use only lowercase letters, numbers, - _ .");

const Input = z.object({
  destination: z.string().trim().startsWith("/", "Destination must be a page on this site").max(300),
  utmSource: token.min(1, "Source is required"),
  utmMedium: token.min(1, "Medium is required"),
  utmCampaign: token.min(1, "Campaign is required"),
  utmContent: token.optional(),
  utmTerm: token.optional(),
  code: z.string().trim().toLowerCase().max(40).regex(/^[a-z0-9-]*$/, "Short code: lowercase letters, numbers and dashes").optional(),
});

export async function createShortLink(_prev: LinkState, formData: FormData): Promise<LinkState> {
  await requireUser(FULL_ACCESS);
  const parsed = Input.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const d = parsed.data;
  const code = d.code || randomBytes(4).toString("hex").slice(0, 6);
  if (await db.shortLink.findUnique({ where: { code } })) return { error: `/go/${code} is already taken` };

  await db.shortLink.create({
    data: {
      code,
      destination: d.destination,
      utmSource: d.utmSource,
      utmMedium: d.utmMedium,
      utmCampaign: d.utmCampaign,
      utmContent: d.utmContent || null,
      utmTerm: d.utmTerm || null,
    },
  });
  revalidatePath("/admin/marketing");
  return { code };
}

export async function deleteShortLink(formData: FormData) {
  await requireUser(FULL_ACCESS);
  await db.shortLink.delete({ where: { id: z.string().parse(formData.get("id")) } });
  revalidatePath("/admin/marketing");
}
