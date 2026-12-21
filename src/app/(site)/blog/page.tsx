import type { Metadata } from "next";
import Link from "next/link";
import { getPosts } from "@/lib/data";
import { Container, PageHeader, Section } from "@/components/ui";

export const metadata: Metadata = {
  title: "Blog: ACCA exam technique",
  description: "Articles on ACCA SBL exam technique, the pre-seen, professional skills and answer writing.",
};

const dateFmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <>
      <PageHeader eyebrow="Blog" title="Exam technique, explained" intro="Practical articles to help you write better answers." />
      <Section>
        <Container className="max-w-3xl">
          <div className="divide-y divide-line border-y border-line">
            {posts.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} className="group block py-8">
                <p className="text-sm text-muted">
                  {p.category} · {dateFmt.format(new Date(p.publishedAt))}
                </p>
                <h2 className="mt-2 text-xl font-semibold tracking-tight group-hover:text-accent">{p.title}</h2>
                <p className="mt-2 leading-relaxed text-muted">{p.excerpt}</p>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
