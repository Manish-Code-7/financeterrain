import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { LEAD_STATUSES, leadFiltersFrom, leadWhere } from "@/lib/leads";
import { Badge, Card, Empty, LinkButton, PageTitle, Table, dateTime, inputClass } from "@/components/admin/ui";

// Admin pages render per request behind login; no instant-navigation shell needed.
export const instant = false;

export const metadata = { title: "Leads" };

const PAGE_SIZE = 50;

export default async function LeadsPage({ searchParams }: PageProps<"/admin/leads">) {
  await requireUser();
  const sp = await searchParams;
  const f = leadFiltersFrom(sp);
  const where = leadWhere(f);

  const [leads, count, courses, sources] = await Promise.all([
    db.lead.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: PAGE_SIZE,
      skip: (f.page - 1) * PAGE_SIZE,
      include: { course: { select: { title: true } } },
    }),
    db.lead.count({ where }),
    db.course.findMany({ select: { id: true, title: true }, orderBy: { sortOrder: "asc" } }),
    db.lead.findMany({ where: { lastUtmSource: { not: null } }, distinct: ["lastUtmSource"], select: { lastUtmSource: true } }),
  ]);

  const qs = new URLSearchParams(Object.entries({ q: f.q, status: f.status, source: f.source, campaign: f.campaign, course: f.course }).filter(([, v]) => v));
  const pages = Math.max(1, Math.ceil(count / PAGE_SIZE));

  return (
    <>
      <PageTitle
        title="Leads"
        description={`${count} enquir${count === 1 ? "y" : "ies"} match your filters`}
        actions={<LinkButton href={`/admin/leads/export?${qs}`} variant="secondary" prefetch={false}>Export CSV</LinkButton>}
      />

      <form className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_auto]">
        <input name="q" defaultValue={f.q} placeholder="Search name, phone, email" className={inputClass} />
        <select name="status" defaultValue={f.status} className={inputClass}>
          <option value="">All statuses</option>
          {LEAD_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <select name="source" defaultValue={f.source} className={inputClass}>
          <option value="">All sources</option>
          {sources.map((s) => <option key={s.lastUtmSource} value={s.lastUtmSource!}>{s.lastUtmSource}</option>)}
        </select>
        <select name="course" defaultValue={f.course} className={inputClass}>
          <option value="">All courses</option>
          {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
        </select>
        {f.campaign && <input type="hidden" name="campaign" value={f.campaign} />}
        <button className="rounded-xl bg-foreground px-4 py-2.5 text-sm font-medium text-background hover:bg-accent">Filter</button>
      </form>
      {f.campaign && (
        <p className="mb-4 text-sm">
          Campaign: <strong>{f.campaign}</strong> · <Link href="/admin/leads" className="text-muted hover:text-foreground">clear</Link>
        </p>
      )}

      <Card>
        {leads.length === 0 ? (
          <Empty>No leads found.</Empty>
        ) : (
          <Table>
            <thead>
              <tr><th>Name</th><th>Phone</th><th>Course</th><th>Source / campaign</th><th>Status</th><th>Received</th></tr>
            </thead>
            <tbody>
              {leads.map((l) => (
                <tr key={l.id}>
                  <td><Link href={`/admin/leads/${l.id}`} className="font-medium hover:text-accent">{l.name}</Link></td>
                  <td className="whitespace-nowrap text-muted">{l.phone}</td>
                  <td className="text-muted">{l.course?.title ?? "–"}</td>
                  <td className="text-muted">
                    {l.lastUtmSource ?? "–"}
                    {l.lastUtmMedium ? ` / ${l.lastUtmMedium}` : ""}
                    {l.lastUtmCampaign && <span className="block text-xs">{l.lastUtmCampaign}</span>}
                  </td>
                  <td><Badge>{l.status}</Badge></td>
                  <td className="whitespace-nowrap text-muted">{dateTime.format(l.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card>

      {pages > 1 && (
        <div className="mt-4 flex items-center justify-between text-sm text-muted">
          <span>Page {f.page} of {pages}</span>
          <div className="flex gap-2">
            {f.page > 1 && <Link href={`?${qs}&page=${f.page - 1}`} className="hover:text-foreground">← Previous</Link>}
            {f.page < pages && <Link href={`?${qs}&page=${f.page + 1}`} className="hover:text-foreground">Next →</Link>}
          </div>
        </div>
      )}
    </>
  );
}
