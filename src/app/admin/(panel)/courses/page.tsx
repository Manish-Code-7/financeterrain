import Link from "next/link";
import { FULL_ACCESS, requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { formatINR } from "@/content/courses";
import { Badge, Card, LinkButton, PageTitle, Table } from "@/components/admin/ui";

// Admin pages render per request behind login; no instant-navigation shell needed.
export const instant = false;

export const metadata = { title: "Courses" };

export default async function CoursesAdminPage() {
  await requireUser(FULL_ACCESS);
  const courses = await db.course.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    include: { _count: { select: { installmentPlans: true, leads: true } } },
  });

  return (
    <>
      <PageTitle title="Courses" description="Prices, content and instalment plans shown on the website." actions={<LinkButton href="/admin/courses/new">New course</LinkButton>} />
      <Card>
        <Table>
          <thead><tr><th>Course</th><th>Paper</th><th>Fee</th><th>Instalment plans</th><th>Leads</th><th>Visible</th><th /></tr></thead>
          <tbody>
            {courses.map((c) => (
              <tr key={c.id}>
                <td>
                  <Link href={`/admin/courses/${c.id}`} className="font-medium hover:text-accent">{c.title}</Link>
                  {c.popular && <span className="ml-2 text-xs text-accent">★ featured</span>}
                </td>
                <td className="text-muted">{c.paper}</td>
                <td>{c.price != null ? formatINR(c.price) : <span className="text-muted">Enquire</span>}</td>
                <td className="text-muted">{c._count.installmentPlans}</td>
                <td className="text-muted">{c._count.leads}</td>
                <td>{c.published ? <Badge tone="PUBLISHED">Yes</Badge> : <Badge tone="DRAFT">Hidden</Badge>}</td>
                <td className="text-right"><a href={`/courses/${c.slug}`} target="_blank" className="text-sm text-muted hover:text-foreground">View ↗</a></td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card>
    </>
  );
}
