"use client";

import { useActionState } from "react";
import { saveCourse, type CourseFormState } from "@/app/admin/(panel)/courses/actions";
import { Button, Card, CardHeader, Field, inputClass } from "./ui";

type Values = {
  id?: string;
  title: string;
  slug: string;
  paper: string;
  summary: string;
  duration: string;
  format: string;
  price: string;
  sittings: string;
  includes: string;
  components: string;
  images: string;
  structure: string;
  faqs: string;
  plans: string;
  sortOrder: number;
  popular: boolean;
  published: boolean;
};

export function CourseForm({ values: v }: { values: Values }) {
  const [state, action, pending] = useActionState<CourseFormState, FormData>(saveCourse, {});

  return (
    <form action={action} className="grid gap-6 lg:grid-cols-[1fr_320px]">
      {v.id && <input type="hidden" name="id" value={v.id} />}

      <div className="min-w-0 space-y-6">
        <h1 className="font-display text-4xl">{v.id ? v.title : "New course"}</h1>

        <Card>
          <CardHeader title="Basics" />
          <div className="grid gap-4 p-5 sm:grid-cols-2">
            <Field label="Title" className="sm:col-span-2"><input name="title" defaultValue={v.title} required className={inputClass} /></Field>
            <Field label="URL slug" hint="Leave empty to generate from the title"><input name="slug" defaultValue={v.slug} className={inputClass} /></Field>
            <Field label="Paper">
              <select name="paper" defaultValue={v.paper} className={inputClass}>
                {["SBL", "SBR", "APM", "Mock"].map((p) => <option key={p}>{p}</option>)}
              </select>
            </Field>
            <Field label="Summary" hint="One or two sentences shown on course cards" className="sm:col-span-2">
              <textarea name="summary" rows={3} defaultValue={v.summary} required className={inputClass} />
            </Field>
            <Field label="Duration"><input name="duration" defaultValue={v.duration} className={inputClass} /></Field>
            <Field label="Format"><input name="format" defaultValue={v.format} className={inputClass} /></Field>
            <Field label="Exam sittings" hint="Comma separated, e.g. March 2027, June 2027" className="sm:col-span-2">
              <input name="sittings" defaultValue={v.sittings} className={inputClass} />
            </Field>
          </div>
        </Card>

        <Card>
          <CardHeader title="Course is made of" description="Shown as “Lectures + Homework + …”. Comma separated." />
          <div className="p-5"><input name="components" defaultValue={v.components} placeholder="Lectures, Homework, Past paper practice, Revision, Mocks" className={inputClass} /></div>
        </Card>

        <Card>
          <CardHeader title="Pictures" description="One image URL per line (e.g. class photos, notes, marked scripts). Shown on the course page." />
          <div className="p-5"><textarea name="images" rows={3} defaultValue={v.images} placeholder="https://…/class-photo.jpg" className={`${inputClass} font-mono text-[13px]`} /></div>
        </Card>

        <Card>
          <CardHeader title="What’s included" description="One item per line" />
          <div className="p-5"><textarea name="includes" rows={8} defaultValue={v.includes} className={inputClass} /></div>
        </Card>

        <Card>
          <CardHeader title="How it works" description="Each step: title on the first line, description below. Leave a blank line between steps." />
          <div className="p-5"><textarea name="structure" rows={9} defaultValue={v.structure} className={`${inputClass} font-mono text-[13px]`} /></div>
        </Card>

        <Card>
          <CardHeader title="FAQs" description="Question on the first line, answer below. Leave a blank line between FAQs." />
          <div className="p-5"><textarea name="faqs" rows={9} defaultValue={v.faqs} className={`${inputClass} font-mono text-[13px]`} /></div>
        </Card>
      </div>

      <div className="space-y-4">
        <Card className="lg:sticky lg:top-6">
          <CardHeader title="Fee & visibility" />
          <div className="space-y-4 p-5">
            <Field label="Course fee (₹)" hint="Whole rupees. Leave empty to show “Enquire for fees”.">
              <input name="price" inputMode="numeric" defaultValue={v.price} placeholder="e.g. 18000" className={inputClass} />
            </Field>
            <Field
              label="Instalment plans"
              hint="One plan per line: Name: amount@days, … First part is @0 (paid at enrolment). Example: 3 instalments: 6000@0, 6000@30, 6000@60"
            >
              <textarea name="plans" rows={4} defaultValue={v.plans} placeholder="3 instalments: 6000@0, 6000@30, 6000@60" className={`${inputClass} font-mono text-[13px]`} />
            </Field>
            <Field label="Display order" hint="Lower numbers show first">
              <input name="sortOrder" type="number" min={0} defaultValue={v.sortOrder} className={inputClass} />
            </Field>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="published" defaultChecked={v.published} /> Visible on website</label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" name="popular" defaultChecked={v.popular} /> Featured (“Most popular”)</label>
            {state.error && <p className="text-sm text-red-700">{state.error}</p>}
            {state.savedAt && !state.error && <p className="text-sm text-accent">Saved ✓ Website updated.</p>}
            <Button disabled={pending} className="w-full">{pending ? "Saving…" : "Save course"}</Button>
          </div>
        </Card>
      </div>
    </form>
  );
}
