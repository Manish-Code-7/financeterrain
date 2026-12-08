"use client";

import { useActionState } from "react";
import { submitEnquiry, type EnquiryState } from "@/app/actions/enquiry";

const input =
  "w-full rounded-2xl border border-line bg-background px-4 py-3 text-base outline-none sm:text-sm transition-colors placeholder:text-muted/70 focus:border-foreground";

export function EnquiryForm({
  courses,
  defaultCourse,
  page,
}: {
  courses: { slug: string; title: string }[];
  defaultCourse?: string;
  page?: string;
}) {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, {});
  const err = state.errors ?? {};

  return (
    <form action={action} className="space-y-4" noValidate>
      <Field label="Full name" error={err.name}>
        <input name="name" autoComplete="name" required className={input} placeholder="Your name" />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Phone / WhatsApp" error={err.phone}>
          <input name="phone" type="tel" autoComplete="tel" required className={input} placeholder="+91 98765 43210" />
        </Field>
        <Field label="Email (optional)" error={err.email}>
          <input name="email" type="email" autoComplete="email" className={input} placeholder="you@example.com" />
        </Field>
      </div>
      <Field label="Interested in">
        <select name="course" defaultValue={defaultCourse ?? ""} className={input}>
          <option value="">Not sure yet</option>
          {courses.map((c) => (
            <option key={c.slug} value={c.slug}>{c.title}</option>
          ))}
        </select>
      </Field>
      <Field label="Message (optional)">
        <textarea name="message" rows={3} className={input} placeholder="Which sitting are you planning for?" />
      </Field>
      <input type="hidden" name="page" value={page ?? ""} />
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-accent disabled:opacity-60"
      >
        {pending ? "Sending…" : "Send enquiry"}
      </button>
      <p className="text-xs text-muted">Dileep usually replies on WhatsApp within a few hours.</p>
    </form>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium">{label}</span>
      {children}
      {error && <span className="block text-xs text-red-700">{error}</span>}
    </label>
  );
}
