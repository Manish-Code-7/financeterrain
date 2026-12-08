import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPost, getPosts, getSite } from "@/lib/data";
import { ButtonLink, Container, Eyebrow } from "@/components/ui";

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  const title = post.seoTitle || post.title;
  const description = post.seoDesc || post.excerpt;
  return {
    title,
    description,
    alternates: { canonical: `/blog/${post.slug}` },
    robots: post.noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "article",
      title,
      description,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images: post.coverUrl ? [post.coverUrl] : undefined,
    },
  };
}

const dateFmt = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric" });

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const site = await getSite();
  const author = post.author && post.author !== "Admin" ? post.author : site.tutor;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: { "@type": "Person", name: author },
    publisher: { "@type": "Organization", name: site.name },
    ...(post.coverUrl && { image: post.coverUrl }),
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Container className="max-w-2xl py-16 sm:py-24">
        <Eyebrow>{post.category}</Eyebrow>
        <h1 className="font-display mt-4 text-5xl leading-[1.05] sm:text-6xl">{post.title}</h1>
        <p className="mt-5 text-sm text-muted">
          By {author} · {dateFmt.format(new Date(post.publishedAt))}
        </p>
        {post.coverUrl && (
          // eslint-disable-next-line @next/next/no-img-element -- admin-provided URL from any host
          <img src={post.coverUrl} alt="" className="mt-10 aspect-[16/9] w-full rounded-3xl object-cover" />
        )}
        {/* HTML is generated server-side from the TipTap document (fixed schema), not raw user HTML. */}
        <div className="prose-min mt-12 text-lg" dangerouslySetInnerHTML={{ __html: post.html }} />
        <div className="mt-16 rounded-3xl bg-subtle p-8">
          <p className="text-lg font-semibold">Want feedback on your own answers?</p>
          <p className="mt-2 text-muted">Get a mock or past paper marked, with a 1:1 review of where your marks went.</p>
          <ButtonLink href="/mock-evaluation" className="mt-6">Mock evaluation</ButtonLink>
        </div>
      </Container>
    </article>
  );
}
