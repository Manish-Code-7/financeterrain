// CSV export of leads (respects the same filters as the Leads page).
import { cookies } from "next/headers";
import { db } from "@/lib/db";
import { leadFiltersFrom, leadWhere } from "@/lib/leads";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

const COLUMNS = [
  "createdAt", "name", "phone", "email", "course", "status", "message", "notes",
  "firstUtmSource", "firstUtmMedium", "firstUtmCampaign", "firstUtmContent", "firstUtmTerm",
  "lastUtmSource", "lastUtmMedium", "lastUtmCampaign", "lastUtmContent", "lastUtmTerm",
  "landingPage", "page", "referrer", "fbclid", "gclid",
] as const;

function cell(v: unknown) {
  let s = v == null ? "" : v instanceof Date ? v.toISOString() : String(v);
  // Prevent spreadsheet formula injection.
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export async function GET(request: Request) {
  const session = await verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session || session.role === "EDITOR") return new Response("Unauthorized", { status: 401 });

  const where = leadWhere(leadFiltersFrom(new URL(request.url).searchParams));
  const leads = await db.lead.findMany({ where, orderBy: { createdAt: "desc" }, include: { course: { select: { title: true } } } });

  const rows = leads.map((l) => COLUMNS.map((c) => cell(c === "course" ? l.course?.title : l[c])).join(","));
  const csv = [COLUMNS.join(","), ...rows].join("\r\n");
  const date = new Date().toISOString().slice(0, 10);

  return new Response("﻿" + csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="leads-${date}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
