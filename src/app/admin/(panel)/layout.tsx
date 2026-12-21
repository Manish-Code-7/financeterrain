import type { Metadata } from "next";
import { Suspense } from "react";
import { AdminNav } from "@/components/admin/nav";
import { LogoMark } from "@/components/logo-mark";
import { logout } from "../login/actions";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · Admin" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="flex min-h-screen flex-1 bg-subtle">
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-line bg-background px-3 py-5 md:flex">
        <a href="/" target="_blank" className="flex items-center gap-2 px-3 text-base font-semibold tracking-tight">
          <LogoMark className="size-7" />
          <span>Finance<span className="text-accent"> Terrain</span></span>
        </a>
        <p className="px-3 text-xs text-muted">Admin panel</p>
        <Suspense fallback={<div className="mt-8 h-64" />}>
          <AdminNav />
        </Suspense>
        <form action={logout} className="mt-auto px-3">
          <button className="text-sm text-muted hover:text-foreground">Sign out</button>
        </form>
      </aside>
      <div className="min-w-0 flex-1">
        {/* Mobile top bar */}
        <div className="flex items-center justify-between border-b border-line bg-background px-5 py-3 md:hidden">
          <span className="text-sm font-semibold">FT · Admin</span>
          <div className="flex items-center gap-3">
            <Suspense fallback={null}>
              <AdminNav mobile />
            </Suspense>
            <form action={logout}>
              <button className="text-xs text-muted hover:text-foreground">Sign out</button>
            </form>
          </div>
        </div>
        <main className="mx-auto w-full max-w-6xl px-5 py-8 sm:px-8 sm:py-10">
          <Suspense fallback={<div className="h-40 animate-pulse rounded-2xl bg-background" />}>{children}</Suspense>
        </main>
      </div>
    </div>
  );
}
