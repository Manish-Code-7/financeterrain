"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const items = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/leads", label: "Leads" },
  { href: "/admin/blog", label: "Blog" },
  { href: "/admin/courses", label: "Courses" },
  { href: "/admin/testimonials", label: "Testimonials" },
  { href: "/admin/marketing", label: "UTM & links" },
  { href: "/admin/settings", label: "Settings" },
];

export function AdminNav({ mobile }: { mobile?: boolean }) {
  const pathname = usePathname();
  const active = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  if (mobile) {
    return (
      <select
        aria-label="Admin navigation"
        value={items.find((i) => active(i.href))?.href ?? "/admin"}
        onChange={(e) => (window.location.href = e.target.value)}
        className="rounded-lg border border-line bg-background px-2 py-1.5 text-sm"
      >
        {items.map((i) => (
          <option key={i.href} value={i.href}>{i.label}</option>
        ))}
      </select>
    );
  }

  return (
    <nav className="mt-8 flex flex-col gap-0.5">
      {items.map((i) => (
        <Link
          key={i.href}
          href={i.href}
          className={clsx(
            "rounded-xl px-3 py-2 text-sm transition-colors",
            active(i.href) ? "bg-subtle font-medium text-foreground" : "text-muted hover:bg-subtle hover:text-foreground",
          )}
        >
          {i.label}
        </Link>
      ))}
    </nav>
  );
}
