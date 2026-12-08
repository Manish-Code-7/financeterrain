import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { Badge, Card, CardHeader, Empty, LinkButton, PageTitle, Stat, Table, dateTime } from "@/components/admin/ui";

// Admin pages render per request behind login; no instant-navigation shell needed.
export const instant = false;

const DAY = 86_400_000;

// Request-time date boundaries (kept outside the component so render stays pure).
function dateRanges() {
  const now = Date.now();
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  return { startOfToday, since: (days: number) => new Date(now - days * DAY) };
}

export default async function DashboardPage() {
  const user = await requireUser();
  const { startOfToday, since } = dateRanges();

  const [today, week, month, total, newLeads, latest, bySource, byCampaign, posts] = await Promise.all([
    db.lead.count({ where: { createdAt: { gte: startOfToday } } }),
    db.lead.count({ where: { createdAt: { gte: since(7) } } }),
    db.lead.count({ where: { createdAt: { gte: since(30) } } }),
    db.lead.count(),
    db.lead.count({ where: { status: "NEW" } }),
    db.lead.findMany({ orderBy: { createdAt: "desc" }, take: 8, include: { course: { select: { title: true } } } }),
    db.lead.groupBy({
      by: ["lastUtmSource", "lastUtmMedium"],
      where: { createdAt: { gte: since(30) } },
      _count: { _all: true },
      orderBy: { _count: { id: "desc" } },
      take: 8,
    }),
    db.lead.groupBy({
      by: ["lastUtmCampaign"],
      where: { createdAt: { gte: since(30) }, lastUtmCampaign: { not: null } },
      _count: { _all: true },
      orderBy: { _count: { id: "desc" } },
      take: 8,
    }),
    db.post.count({ where: { status: "PUBLISHED" } }),
  ]);

  return (
    <>
      <PageTitle
        title={`Hello, ${user.name.split(" ")[0]}`}
        description="Here's how the website is doing."
        actions={
          <>
            <LinkButton href="/admin/blog/new" variant="secondary">New blog post</LinkButton>
            <LinkButton href="/admin/marketing">Build a UTM link</LinkButton>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <Stat label="Leads today" value={today} />
        <Stat label="Last 7 days" value={week} />
        <Stat label="Last 30 days" value={month} />
        <Stat label="All time" value={total} />
        <Stat label="Waiting for reply" value={newLeads} sub="status: New" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title="Leads by source" description="Last 30 days · last touch" />
          {bySource.length === 0 ? (
            <Empty>No leads yet.</Empty>
          ) : (
            <Table>
              <thead><tr><th>Source / medium</th><th className="text-right">Leads</th></tr></thead>
              <tbody>
                {bySource.map((r) => (
                  <tr key={`${r.lastUtmSource}-${r.lastUtmMedium}`}>
                    <td>{r.lastUtmSource ?? "(unknown)"} <span className="text-muted">/ {r.lastUtmMedium ?? "–"}</span></td>
                    <td className="text-right font-medium">{r._count._all}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card>
        <Card>
          <CardHeader title="Leads by campaign" description="Last 30 days · utm_campaign" />
          {byCampaign.length === 0 ? (
            <Empty>No campaign leads yet. Share links from “UTM & links” to start tracking.</Empty>
          ) : (
            <Table>
              <thead><tr><th>Campaign</th><th className="text-right">Leads</th></tr></thead>
              <tbody>
                {byCampaign.map((r) => (
                  <tr key={r.lastUtmCampaign}>
                    <td>
                      <Link href={`/admin/leads?campaign=${encodeURIComponent(r.lastUtmCampaign ?? "")}`} className="hover:text-accent">{r.lastUtmCampaign}</Link>
                    </td>
                    <td className="text-right font-medium">{r._count._all}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader title="Latest enquiries" actions={<Link href="/admin/leads" className="text-sm text-muted hover:text-foreground">View all →</Link>} />
        {latest.length === 0 ? (
          <Empty>No enquiries yet. They’ll appear here as soon as someone fills in a form.</Empty>
        ) : (
          <Table>
            <thead><tr><th>Name</th><th>Course</th><th>Source</th><th>Status</th><th>When</th></tr></thead>
            <tbody>
              {latest.map((l) => (
                <tr key={l.id}>
                  <td><Link href={`/admin/leads/${l.id}`} className="font-medium hover:text-accent">{l.name}</Link></td>
                  <td className="text-muted">{l.course?.title ?? "–"}</td>
                  <td className="text-muted">{l.lastUtmSource ?? "–"}{l.lastUtmCampaign ? ` · ${l.lastUtmCampaign}` : ""}</td>
                  <td><Badge>{l.status}</Badge></td>
                  <td className="whitespace-nowrap text-muted">{dateTime.format(l.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card>

      <p className="mt-6 text-xs text-muted">{posts} published blog post{posts === 1 ? "" : "s"} · Payments dashboard arrives with Razorpay (Phase 5).</p>
    </>
  );
}
