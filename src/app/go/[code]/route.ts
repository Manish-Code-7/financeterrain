// Short links: financeterrain.com/go/<code> → destination page with UTM parameters attached.
import { connection } from "next/server";
import { db } from "@/lib/db";

export async function GET(request: Request, ctx: RouteContext<"/go/[code]">) {
  await connection(); // always run at request time (click counting)
  const { code } = await ctx.params;
  const link = await db.shortLink.findUnique({ where: { code: code.toLowerCase() } });
  const base = new URL(request.url);
  if (!link) return Response.redirect(new URL("/", base), 302);

  // Count the click without blocking the redirect on failure.
  await db.shortLink.update({ where: { id: link.id }, data: { clicks: { increment: 1 } } }).catch(() => {});

  const target = new URL(link.destination, base);
  const params: Record<string, string | null> = {
    utm_source: link.utmSource,
    utm_medium: link.utmMedium,
    utm_campaign: link.utmCampaign,
    utm_content: link.utmContent,
    utm_term: link.utmTerm,
  };
  for (const [k, v] of Object.entries(params)) if (v) target.searchParams.set(k, v);
  // Keep ad click IDs if the platform appended them to the short link.
  for (const k of ["fbclid", "gclid"]) {
    const v = base.searchParams.get(k);
    if (v) target.searchParams.set(k, v);
  }
  return Response.redirect(target, 302);
}
