import { FULL_ACCESS, requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { siteUrl } from "@/lib/site";
import { Card, CardHeader, Empty, PageTitle, Table, dateOnly } from "@/components/admin/ui";
import { UtmBuilder } from "@/components/admin/utm-builder";
import { CopyButton } from "@/components/admin/copy-button";
import { deleteShortLink } from "./actions";
import { ConfirmButton } from "@/components/admin/confirm-button";

// Admin pages render per request behind login; no instant-navigation shell needed.
export const instant = false;

export const metadata = { title: "UTM & links" };

export default async function MarketingPage() {
  await requireUser(FULL_ACCESS);
  const [courses, posts, links, leadCounts] = await Promise.all([
    db.course.findMany({ where: { published: true }, select: { slug: true, title: true }, orderBy: { sortOrder: "asc" } }),
    db.post.findMany({ where: { status: "PUBLISHED" }, select: { slug: true, title: true }, orderBy: { publishedAt: "desc" }, take: 20 }),
    db.shortLink.findMany({ orderBy: { createdAt: "desc" } }),
    db.lead.groupBy({ by: ["lastUtmCampaign"], where: { lastUtmCampaign: { not: null } }, _count: { _all: true } }),
  ]);
  const leadsByCampaign = new Map(leadCounts.map((r) => [r.lastUtmCampaign, r._count._all]));

  const destinations = [
    { group: "Pages", items: [["/", "Home"], ["/courses", "All courses"], ["/mock-evaluation", "Mock evaluation"], ["/contact", "Contact"], ["/results", "Results"], ["/blog", "Blog"]] },
    { group: "Courses", items: courses.map((c) => [`/courses/${c.slug}`, c.title]) },
    { group: "Blog posts", items: posts.map((p) => [`/blog/${p.slug}`, p.title]) },
  ] as { group: string; items: [string, string][] }[];

  return (
    <>
      <PageTitle title="UTM & links" description="Build tracked links for Instagram, ads and WhatsApp. Every enquiry records which link it came from." />
      <UtmBuilder destinations={destinations} siteUrl={siteUrl} />

      <Card className="mt-8">
        <CardHeader title="Short links" description="financeterrain.com/go/… adds your UTM tags automatically. Good for Instagram bio, stories and WhatsApp." />
        {links.length === 0 ? (
          <Empty>No short links yet. Build one above.</Empty>
        ) : (
          <Table>
            <thead><tr><th>Short link</th><th>Goes to</th><th>Campaign</th><th className="text-right">Clicks</th><th className="text-right">Leads*</th><th>Created</th><th /></tr></thead>
            <tbody>
              {links.map((l) => {
                const short = `${siteUrl}/go/${l.code}`;
                return (
                  <tr key={l.id}>
                    <td className="whitespace-nowrap">
                      <span className="font-mono text-[13px]">/go/{l.code}</span> <CopyButton text={short} />
                    </td>
                    <td className="text-muted">{l.destination}</td>
                    <td className="text-muted">{l.utmSource} / {l.utmMedium} / <span className="text-foreground">{l.utmCampaign}</span>{l.utmContent ? ` / ${l.utmContent}` : ""}</td>
                    <td className="text-right font-medium">{l.clicks}</td>
                    <td className="text-right font-medium">{leadsByCampaign.get(l.utmCampaign) ?? 0}</td>
                    <td className="whitespace-nowrap text-muted">{dateOnly.format(l.createdAt)}</td>
                    <td className="text-right">
                      <form action={deleteShortLink}>
                        <input type="hidden" name="id" value={l.id} />
                        <ConfirmButton message="Delete this short link? Anyone using it will land on the home page." className="text-xs text-muted hover:text-red-700">Delete</ConfirmButton>
                      </form>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        )}
        <p className="border-t border-line px-5 py-3 text-xs text-muted">* Leads whose last-touch campaign matches this link’s utm_campaign (from any link using that campaign name).</p>
      </Card>
    </>
  );
}
