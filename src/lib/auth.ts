import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "./db";
import { SESSION_COOKIE, verifySession } from "./session";

type Role = "OWNER" | "EDITOR" | "DEVELOPER";

/** Authoritative check for admin pages and server actions. Redirects to login if not signed in. */
export async function requireUser(roles?: Role[]) {
  const session = await verifySession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/admin/login");
  const user = await db.user.findUnique({
    where: { id: session.uid },
    select: { id: true, name: true, email: true, role: true },
  });
  if (!user) redirect("/admin/login");
  if (roles && !roles.includes(user.role)) redirect("/admin?denied=1");
  return user;
}

/** Owner + developer can manage everything; editors only blog and testimonials. */
export const FULL_ACCESS: Role[] = ["OWNER", "DEVELOPER"];
