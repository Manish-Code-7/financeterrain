import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { Badge, Button, Card, CardHeader, Field, PageTitle, inputClass } from "@/components/admin/ui";
import { deleteTestimonial, saveTestimonial } from "./actions";
import { ConfirmButton } from "@/components/admin/confirm-button";

// Admin pages render per request behind login; no instant-navigation shell needed.
export const instant = false;

export const metadata = { title: "Testimonials" };

type T = { id?: string; name: string; paper: string; sitting: string | null; mark: number | null; quote: string; sortOrder: number; featured: boolean };

export default async function TestimonialsPage() {
  await requireUser();
  const items = await db.testimonial.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] });

  return (
    <>
      <PageTitle title="Testimonials" description="Student reviews and results shown on the home, results and course pages." />
      <Card className="mb-8">
        <CardHeader title="Add a review" />
        <TestimonialForm t={{ name: "", paper: "SBL", sitting: null, mark: null, quote: "", sortOrder: 0, featured: true }} />
      </Card>

      <div className="space-y-4">
        {items.map((t) => (
          <Card key={t.id}>
            <details>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                <div className="min-w-0">
                  <p className="font-medium">
                    {t.name} <span className="font-normal text-muted">· {t.paper}{t.mark ? ` · ${t.mark} marks` : ""}{t.sitting ? ` · ${t.sitting}` : ""}</span>
                  </p>
                  <p className="mt-1 line-clamp-2 text-sm text-muted">“{t.quote}”</p>
                </div>
                {t.featured ? <Badge tone="PUBLISHED">Shown</Badge> : <Badge tone="DRAFT">Hidden</Badge>}
              </summary>
              <div className="border-t border-line">
                <TestimonialForm t={t} />
                <form action={deleteTestimonial} className="px-5 pb-5">
                  <input type="hidden" name="id" value={t.id} />
                  <ConfirmButton message="Delete this testimonial? This cannot be undone." className="text-sm text-red-700 hover:underline">Delete</ConfirmButton>
                </form>
              </div>
            </details>
          </Card>
        ))}
      </div>
    </>
  );
}

function TestimonialForm({ t }: { t: T }) {
  return (
    <form action={saveTestimonial} className="grid gap-4 p-5 sm:grid-cols-4">
      {t.id && <input type="hidden" name="id" value={t.id} />}
      <Field label="Student name" className="sm:col-span-2"><input name="name" defaultValue={t.name} required className={inputClass} /></Field>
      <Field label="Paper"><input name="paper" defaultValue={t.paper} required className={inputClass} /></Field>
      <Field label="Mark (optional)"><input name="mark" inputMode="numeric" defaultValue={t.mark ?? ""} className={inputClass} /></Field>
      <Field label="Sitting (optional)" className="sm:col-span-2"><input name="sitting" defaultValue={t.sitting ?? ""} placeholder="September 2026" className={inputClass} /></Field>
      <Field label="Order"><input name="sortOrder" type="number" min={0} defaultValue={t.sortOrder} className={inputClass} /></Field>
      <label className="flex items-end gap-2 pb-3 text-sm"><input type="checkbox" name="featured" defaultChecked={t.featured} /> Show on website</label>
      <Field label="Review" className="sm:col-span-4"><textarea name="quote" rows={4} defaultValue={t.quote} required className={inputClass} /></Field>
      <div className="sm:col-span-4"><Button>{t.id ? "Save changes" : "Add review"}</Button></div>
    </form>
  );
}
