import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { Badge, Card, Empty, LinkButton, PageTitle, Table, dateOnly } from "@/components/admin/ui";

// Admin pages render per request behind login; no instant-navigation shell needed.
export const instant = false;

export const metadata = { title: "Blog" };

export default async function BlogAdminPage() {
  await requireUser();
  const posts = await db.post.findMany({ orderBy: [{ updatedAt: "desc" }], select: { id: true, title: true, slug: true, status: true, category: true, publishedAt: true, updatedAt: true } });

  return (
    <>
      <PageTitle title="Blog" description="Write and publish articles. Published posts appear on /blog right away." actions={<LinkButton href="/admin/blog/new">New post</LinkButton>} />
      <Card>
        {posts.length === 0 ? (
          <Empty>No posts yet.</Empty>
        ) : (
          <Table>
            <thead><tr><th>Title</th><th>Category</th><th>Status</th><th>Published</th><th>Updated</th><th /></tr></thead>
            <tbody>
              {posts.map((p) => (
                <tr key={p.id}>
                  <td><Link href={`/admin/blog/${p.id}`} className="font-medium hover:text-accent">{p.title}</Link></td>
                  <td className="text-muted">{p.category}</td>
                  <td><Badge>{p.status}</Badge></td>
                  <td className="text-muted">{p.publishedAt ? dateOnly.format(p.publishedAt) : "–"}</td>
                  <td className="text-muted">{dateOnly.format(p.updatedAt)}</td>
                  <td className="text-right">
                    {p.status === "PUBLISHED" && <a href={`/blog/${p.slug}`} target="_blank" className="text-sm text-muted hover:text-foreground">View ↗</a>}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card>
    </>
  );
}
