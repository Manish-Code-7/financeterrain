// Cover image for an Instagram reel/post shown in the Socials section.
// Instagram's CDN links are signed and expire, so we fetch through the stable
// /p/<code>/media/ redirect and let our CDN cache the bytes for a day.
import { connection } from "next/server";
import { getSocials } from "@/lib/data";
import { instagramCode } from "@/lib/socials";

const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131 Safari/537.36";

export async function GET(_req: Request, ctx: RouteContext<"/api/ig/[code]">) {
  await connection();
  const { code } = await ctx.params;
  // Only serve reels the admin has configured: this is not an open image proxy.
  const allowed = (await getSocials()).instagram.map(instagramCode);
  if (!/^[A-Za-z0-9_-]{5,40}$/.test(code) || !allowed.includes(code)) return new Response("Not found", { status: 404 });

  try {
    const res = await fetch(`https://www.instagram.com/p/${code}/media/?size=l`, {
      headers: { "user-agent": UA },
      redirect: "follow",
      signal: AbortSignal.timeout(8000),
    });
    const type = res.headers.get("content-type") ?? "";
    if (!res.ok || !type.startsWith("image/")) return new Response("Unavailable", { status: 502 });
    return new Response(res.body, {
      headers: {
        "content-type": type,
        "cache-control": "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
      },
    });
  } catch {
    return new Response("Unavailable", { status: 502 });
  }
}
