import { NextResponse, type NextRequest } from "next/server";
import { ATTR_COOKIE, ATTR_MAX_AGE, parseAttribution, updateAttribution } from "@/lib/attribution";
import { SESSION_COOKIE, verifySession } from "@/lib/session";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Admin: optimistic auth check (pages and actions re-check with requireUser()).
  if (pathname.startsWith("/admin")) {
    if (pathname === "/admin/login") return NextResponse.next();
    const session = await verifySession(request.cookies.get(SESSION_COOKIE)?.value);
    if (!session) return NextResponse.redirect(new URL("/admin/login", request.url));
    return NextResponse.next();
  }

  // Public pages: record UTM / click-id attribution in a first-party cookie.
  const response = NextResponse.next();
  const current = parseAttribution(request.cookies.get(ATTR_COOKIE)?.value);
  const next = updateAttribution(current, request.nextUrl, request.headers.get("referer"), request.nextUrl.hostname);
  if (next) {
    response.cookies.set(ATTR_COOKIE, JSON.stringify(next), {
      maxAge: ATTR_MAX_AGE,
      httpOnly: true,
      sameSite: "lax",
      secure: request.nextUrl.protocol === "https:",
      path: "/",
    });
  }
  return response;
}

export const config = {
  matcher: [
    // Pages only: skip API, Next internals, files with extensions, and prefetches.
    {
      source: "/((?!api|_next/static|_next/image|go/|favicon.ico|.*\\.[a-zA-Z0-9]+$).*)",
      missing: [
        { type: "header", key: "next-router-prefetch" },
        { type: "header", key: "purpose", value: "prefetch" },
      ],
    },
  ],
};
