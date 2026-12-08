import type { Prisma } from "@/generated/prisma/client";

export const LEAD_STATUSES = ["NEW", "CONTACTED", "INTERESTED", "PAID", "LOST"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export type LeadFilters = { q: string; status: string; source: string; campaign: string; course: string; page: number };

export function leadFiltersFrom(sp: Record<string, string | string[] | undefined> | URLSearchParams): LeadFilters {
  const get = (k: string) => {
    const v = sp instanceof URLSearchParams ? sp.get(k) : sp[k];
    return typeof v === "string" ? v.trim() : "";
  };
  return {
    q: get("q"),
    status: get("status"),
    source: get("source"),
    campaign: get("campaign"),
    course: get("course"),
    page: Math.max(1, Number(get("page")) || 1),
  };
}

export function leadWhere(f: LeadFilters): Prisma.LeadWhereInput {
  return {
    ...(f.status && (LEAD_STATUSES as readonly string[]).includes(f.status) && { status: f.status as LeadStatus }),
    ...(f.source && { lastUtmSource: f.source }),
    ...(f.campaign && { lastUtmCampaign: f.campaign }),
    ...(f.course && { courseId: f.course }),
    ...(f.q && {
      OR: [
        { name: { contains: f.q, mode: "insensitive" } },
        { phone: { contains: f.q } },
        { email: { contains: f.q, mode: "insensitive" } },
      ],
    }),
  };
}
