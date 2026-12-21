"use server";

import { updateTag } from "next/cache";
import { z } from "zod";
import { FULL_ACCESS, requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { TAGS } from "@/lib/data";
import { instagramCode, youtubeId } from "@/lib/socials";

export type SettingsState = { error?: string; savedAt?: number };

const url = z.union([z.literal(""), z.url("Enter a full URL starting with https://")]);

const SiteInput = z.object({
  name: z.string().trim().min(2).max(60),
  tutor: z.string().trim().min(2).max(60),
  description: z.string().trim().max(300),
  email: z.email(),
  phone: z.string().trim().max(30),
  whatsapp: z.string().trim().regex(/^\d{10,15}$/, "WhatsApp number: digits only with country code, e.g. 918919810267"),
  address: z.string().trim().max(200),
  instagram: url,
  youtube: url,
  enrollmentBadge: z.string().trim().max(60),
  lmsUrl: url,
});

export async function saveSiteSettings(_prev: SettingsState, formData: FormData): Promise<SettingsState> {
  await requireUser(FULL_ACCESS);
  const parsed = SiteInput.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  await db.setting.upsert({ where: { key: "site" }, update: { value: parsed.data }, create: { key: "site", value: parsed.data } });
  updateTag(TAGS.settings);
  return { savedAt: Date.now() };
}

const TrackingInput = z.object({
  metaPixelId: z.string().trim().regex(/^(\d{10,20})?$/, "Meta Pixel ID is a 15–16 digit number"),
  metaCapiToken: z.string().trim().max(500),
  metaTestEventCode: z.string().trim().max(40),
  ga4Id: z.string().trim().regex(/^(G-[A-Z0-9]{4,15})?$/, "GA4 ID looks like G-XXXXXXXXXX"),
});

export async function saveTracking(_prev: SettingsState, formData: FormData): Promise<SettingsState> {
  await requireUser(FULL_ACCESS);
  const parsed = TrackingInput.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const current = await db.setting.findUnique({ where: { key: "tracking" } });
  const prev = (current?.value ?? {}) as { metaCapiToken?: string };
  // An empty token field means "keep the saved token" (the token is never sent back to the browser).
  const value = { ...parsed.data, metaCapiToken: parsed.data.metaCapiToken || prev.metaCapiToken || "" };
  await db.setting.upsert({ where: { key: "tracking" }, update: { value }, create: { key: "tracking", value } });
  updateTag(TAGS.settings);
  return { savedAt: Date.now() };
}

export async function saveSocials(_prev: SettingsState, formData: FormData): Promise<SettingsState> {
  await requireUser(FULL_ACCESS);
  const list = (name: string) => formData.getAll(name).map((v) => String(v).trim()).filter(Boolean).slice(0, 3);
  const youtube = list("youtube");
  const instagram = list("instagram");
  const badYt = youtube.find((u) => !youtubeId(u));
  if (badYt) return { error: `Not a YouTube video link: ${badYt.slice(0, 60)}` };
  const badIg = instagram.find((u) => !instagramCode(u));
  if (badIg) return { error: `Not an Instagram post or reel link: ${badIg.slice(0, 60)}` };
  const value = { youtube, instagram };
  await db.setting.upsert({ where: { key: "socials" }, update: { value }, create: { key: "socials", value } });
  updateTag(TAGS.settings);
  return { savedAt: Date.now() };
}
