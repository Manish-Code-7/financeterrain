"use server";

import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import { generateHTML } from "@tiptap/html/server";
import { z } from "zod";
import type { JSONContent } from "@tiptap/react";
import type { Prisma } from "@/generated/prisma/client";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { TAGS } from "@/lib/data";
import { editorExtensions } from "@/lib/editor-extensions";
import { slugify } from "@/lib/slug";

export type PostFormState = { error?: string; savedAt?: number; id?: string };

const PostInput = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(3, "Title is too short").max(200),
  slug: z.string().trim().max(120).optional(),
  excerpt: z.string().trim().max(400).optional(),
  category: z.string().trim().min(1).max(40),
  coverUrl: z.union([z.literal(""), z.url("Cover image must be a full URL (https://…)")]).optional(),
  seoTitle: z.string().trim().max(70).optional(),
  seoDesc: z.string().trim().max(170).optional(),
  noindex: z.literal("on").optional(),
  status: z.enum(["DRAFT", "PUBLISHED"]),
  content: z.string().min(2),
});

export async function savePost(_prev: PostFormState, formData: FormData): Promise<PostFormState> {
  const user = await requireUser();
  const parsed = PostInput.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  const d = parsed.data;

  let doc: JSONContent;
  try {
    doc = JSON.parse(d.content);
    if (doc?.type !== "doc") throw new Error();
  } catch {
    return { error: "The article content could not be read. Please try again." };
  }

  const slug = slugify(d.slug || d.title);
  if (!slug) return { error: "Please enter a URL slug." };
  const clash = await db.post.findFirst({ where: { slug, NOT: d.id ? { id: d.id } : undefined }, select: { id: true } });
  if (clash) return { error: `Another post already uses the URL /blog/${slug}` };

  const existing = d.id ? await db.post.findUnique({ where: { id: d.id }, select: { publishedAt: true } }) : null;
  const data = {
    title: d.title,
    slug,
    excerpt: d.excerpt ?? "",
    category: d.category,
    coverUrl: d.coverUrl || null,
    seoTitle: d.seoTitle || null,
    seoDesc: d.seoDesc || null,
    noindex: d.noindex === "on",
    status: d.status,
    content: doc as Prisma.InputJsonValue,
    html: generateHTML(doc, editorExtensions),
    publishedAt: d.status === "PUBLISHED" ? (existing?.publishedAt ?? new Date()) : existing?.publishedAt ?? null,
  };

  const post = d.id
    ? await db.post.update({ where: { id: d.id }, data })
    : await db.post.create({ data: { ...data, authorId: user.id } });

  updateTag(TAGS.posts);
  if (!d.id) redirect(`/admin/blog/${post.id}?created=1`);
  return { savedAt: Date.now(), id: post.id };
}

export async function deletePost(formData: FormData) {
  await requireUser();
  const id = z.string().min(1).parse(formData.get("id"));
  await db.post.delete({ where: { id } });
  updateTag(TAGS.posts);
  redirect("/admin/blog");
}
