"use server";

import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { SESSION_COOKIE, SESSION_TTL_SECONDS, signSession } from "@/lib/session";

export type LoginState = { error?: string };

// Simple in-memory throttle per email (per server instance). Good enough for a single-admin site.
const attempts = new Map<string, { count: number; until: number }>();
// Compared against when the email is unknown, so response time does not reveal which emails exist.
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", 12);

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Enter your email and password." };

  const a = attempts.get(email);
  if (a && a.count >= 5 && a.until > Date.now()) return { error: "Too many attempts. Try again in 10 minutes." };

  const user = await db.user.findUnique({ where: { email } });
  const ok = user ? await bcrypt.compare(password, user.passwordHash) : await bcrypt.compare(password, DUMMY_HASH);
  if (!user || !ok) {
    const next = { count: (a?.until ?? 0) > Date.now() ? (a?.count ?? 0) + 1 : 1, until: Date.now() + 10 * 60_000 };
    attempts.set(email, next);
    return { error: "Wrong email or password." };
  }
  attempts.delete(email);

  (await cookies()).set(SESSION_COOKIE, await signSession({ uid: user.id, role: user.role }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/admin/login");
}
