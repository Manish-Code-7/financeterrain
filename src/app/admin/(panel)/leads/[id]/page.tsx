import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { LEAD_STATUSES } from "@/lib/leads";
import { getSite } from "@/lib/data";
import { whatsappLink } from "@/lib/site";
import { Badge, Button, Card, CardHeader, Field, PageTitle, dateTime, inputClass } from "@/components/admin/ui";
import { deleteLead, updateLead } from "../actions";
import { ConfirmButton } from "@/components/admin/confirm-button";

// Admin pages render per request behind login; no instant-navigation shell needed.
export const instant = false;

export const metadata = { title: "Lead" };

export default async function LeadPage({ params }: PageProps<"/admin/leads/[id]">) {
  await requireUser();
  const { id } = await params;
  const [lead, site] = await Promise.all([
    db.lead.findUnique({ where: { id }, include: { course: { select: { title: true, slug: true } } } }),
    getSite(),
  ]);
  if (!lead) notFound();

  const phoneDigits = lead.phone.replace(/\D/g, "");
  const waNumber = phoneDigits.length === 10 ? `91${phoneDigits}` : phoneDigits;
  const firstName = lead.name.split(" ")[0];
  const waMessage = `Hi ${firstName}, this is ${site.tutor.split(" ")[0]} from Finance Terrain. Thanks for your enquiry${lead.course ? ` about the ${lead.course.title}` : ""}!`;

  const attribution: [string, string | null][] = [
    ["First touch", [lead.firstUtmSource, lead.firstUtmMedium, lead.firstUtmCampaign].filter(Boolean).join(" / ") || null],
    ["Last touch", [lead.lastUtmSource, lead.lastUtmMedium, lead.lastUtmCampaign].filter(Boolean).join(" / ") || null],
    ["utm_content", lead.lastUtmContent ?? lead.firstUtmContent],
    ["utm_term", lead.lastUtmTerm ?? lead.firstUtmTerm],
    ["Landing page", lead.landingPage],
    ["Form page", lead.page],
    ["Referrer", lead.referrer],
    ["fbclid", lead.fbclid ? `${lead.fbclid.slice(0, 24)}…` : null],
    ["gclid", lead.gclid ? `${lead.gclid.slice(0, 24)}…` : null],
  ];

  return (
    <>
      <p className="mb-3 text-sm"><Link href="/admin/leads" className="text-muted hover:text-foreground">← All leads</Link></p>
      <PageTitle
        title={lead.name}
        description={`Received ${dateTime.format(lead.createdAt)}`}
        actions={
          <a href={whatsappLink(waNumber, waMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-full bg-[#25D366] px-4 py-2 text-sm font-medium text-white hover:opacity-90">
            Reply on WhatsApp
          </a>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <Card>
            <CardHeader title="Enquiry" actions={<Badge>{lead.status}</Badge>} />
            <dl className="grid gap-x-6 gap-y-4 p-5 text-sm sm:grid-cols-2">
              <Item label="Phone"><a href={`tel:${lead.phone}`} className="hover:text-accent">{lead.phone}</a></Item>
              <Item label="Email">{lead.email ? <a href={`mailto:${lead.email}`} className="hover:text-accent">{lead.email}</a> : "–"}</Item>
              <Item label="Course">{lead.course?.title ?? "Not sure yet"}</Item>
              <Item label="Updated">{dateTime.format(lead.updatedAt)}</Item>
              <div className="sm:col-span-2">
                <dt className="text-xs text-muted">Message</dt>
                <dd className="mt-1 whitespace-pre-wrap">{lead.message || "–"}</dd>
              </div>
            </dl>
          </Card>

          <Card>
            <CardHeader title="Where this lead came from" description="Captured automatically from UTM tags and ad click IDs" />
            <dl className="divide-y divide-line text-sm">
              {attribution.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[140px_1fr] gap-4 px-5 py-2.5">
                  <dt className="text-muted">{k}</dt>
                  <dd className="break-all">{v || "–"}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader title="Follow-up" />
            <form action={updateLead} className="space-y-4 p-5">
              <input type="hidden" name="id" value={lead.id} />
              <Field label="Status">
                <select name="status" defaultValue={lead.status} className={inputClass}>
                  {LEAD_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </Field>
              <Field label="Notes" hint="Only visible in the admin.">
                <textarea name="notes" rows={6} defaultValue={lead.notes ?? ""} className={inputClass} placeholder="Called on Monday, will join March batch…" />
              </Field>
              <Button className="w-full">Save</Button>
            </form>
          </Card>
          <form action={deleteLead}>
            <input type="hidden" name="id" value={lead.id} />
            <ConfirmButton message="Delete this lead permanently? This cannot be undone." className="w-full rounded-full border border-red-200 px-4 py-2 text-sm font-medium text-red-700 hover:bg-red-50">Delete lead</ConfirmButton>
          </form>
        </div>
      </div>
    </>
  );
}

function Item({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-1">{children}</dd>
    </div>
  );
}
