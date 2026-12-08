// Seeds the database with the content scraped from Dileep's current site + the first admin user.
// Run: pnpm db:seed   (safe to re-run: uses upserts)
import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { generateHTML } from "@tiptap/html/server";
import { PrismaClient } from "../src/generated/prisma/client";
import { courses } from "../src/content/courses";
import { testimonials } from "../src/content/testimonials";
import { posts } from "../src/content/posts";
import { editorExtensions } from "../src/lib/editor-extensions";
import { siteDefaults } from "../src/lib/site";

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });

function blocksToDoc(blocks: (typeof posts)[number]["blocks"]) {
  const text = (t: string) => [{ type: "text", text: t }];
  return {
    type: "doc",
    content: blocks.map((b) => {
      if (b.type === "ul") {
        return {
          type: "bulletList",
          content: b.items.map((i) => ({ type: "listItem", content: [{ type: "paragraph", content: text(i) }] })),
        };
      }
      return b.type === "h2"
        ? { type: "heading", attrs: { level: 2 }, content: text(b.text) }
        : { type: "paragraph", content: text(b.text) };
    }),
  };
}

async function main() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) throw new Error("Set ADMIN_EMAIL and ADMIN_PASSWORD in .env");

  const admin = await db.user.upsert({
    where: { email },
    update: {},
    create: { email, name: "Admin", role: "OWNER", passwordHash: await bcrypt.hash(password, 12) },
  });

  for (const [i, c] of courses.entries()) {
    const { installmentPlans, ...data } = c;
    const course = await db.course.upsert({
      where: { slug: c.slug },
      update: {},
      create: { ...data, structure: data.structure, faqs: data.faqs, popular: !!c.popular, sortOrder: i },
    });
    if ((await db.installmentPlan.count({ where: { courseId: course.id } })) === 0) {
      for (const p of installmentPlans) {
        await db.installmentPlan.create({ data: { courseId: course.id, name: p.name, parts: p.parts } });
      }
    }
  }

  if ((await db.testimonial.count()) === 0) {
    await db.testimonial.createMany({
      data: testimonials.map((t, i) => ({ ...t, sitting: t.sitting ?? null, mark: t.mark ?? null, sortOrder: i })),
    });
  }

  for (const p of posts) {
    const doc = blocksToDoc(p.blocks);
    await db.post.upsert({
      where: { slug: p.slug },
      update: {},
      create: {
        slug: p.slug,
        title: p.title,
        excerpt: p.excerpt,
        category: p.category,
        content: doc,
        html: generateHTML(doc, editorExtensions),
        status: "PUBLISHED",
        publishedAt: new Date(p.publishedAt),
        authorId: admin.id,
      },
    });
  }

  await db.setting.upsert({ where: { key: "site" }, update: {}, create: { key: "site", value: siteDefaults } });

  console.log(`Seeded. Admin: ${email}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
