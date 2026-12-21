"use client";

import { useActionState } from "react";
import { saveSiteSettings, saveTracking, saveSocials, type SettingsState } from "@/app/admin/(panel)/settings/actions";
import type { SiteSettings } from "@/lib/site";
import { Button, Card, CardHeader, Field, inputClass } from "./ui";

function Status({ state }: { state: SettingsState }) {
  if (state.error) return <p className="text-sm text-red-700">{state.error}</p>;
  if (state.savedAt) return <p className="text-sm text-accent">Saved ✓ Website updated.</p>;
  return null;
}

export function SiteSettingsForm({ values: v }: { values: SiteSettings }) {
  const [state, action, pending] = useActionState<SettingsState, FormData>(saveSiteSettings, {});
  return (
    <Card>
      <CardHeader title="Website & contact" />
      <form action={action} className="grid gap-4 p-5 sm:grid-cols-2">
        <Field label="Brand name"><input name="name" defaultValue={v.name} className={inputClass} /></Field>
        <Field label="Tutor name"><input name="tutor" defaultValue={v.tutor} className={inputClass} /></Field>
        <Field label="Site description" hint="Used for Google and social sharing" className="sm:col-span-2">
          <textarea name="description" rows={3} defaultValue={v.description} className={inputClass} />
        </Field>
        <Field label="Email"><input name="email" type="email" defaultValue={v.email} className={inputClass} /></Field>
        <Field label="Phone (display)"><input name="phone" defaultValue={v.phone} className={inputClass} /></Field>
        <Field label="WhatsApp number" hint="Digits with country code, no + or spaces"><input name="whatsapp" defaultValue={v.whatsapp} className={inputClass} /></Field>
        <Field label="Enrolment badge" hint="Shown at the top of the home page"><input name="enrollmentBadge" defaultValue={v.enrollmentBadge} className={inputClass} /></Field>
        <Field label="Address" className="sm:col-span-2"><input name="address" defaultValue={v.address} className={inputClass} /></Field>
        <Field label="Instagram URL"><input name="instagram" defaultValue={v.instagram} className={inputClass} /></Field>
        <Field label="YouTube URL"><input name="youtube" defaultValue={v.youtube} className={inputClass} /></Field>
        <Field label="Learning platform (LMS) URL" hint="Where students go after paying" className="sm:col-span-2">
          <input name="lmsUrl" defaultValue={v.lmsUrl} placeholder="https://…" className={inputClass} />
        </Field>
        <div className="flex items-center gap-4 sm:col-span-2">
          <Button disabled={pending}>{pending ? "Saving…" : "Save"}</Button>
          <Status state={state} />
        </div>
      </form>
    </Card>
  );
}

export function TrackingForm({ values: v, hasCapiToken }: { values: { metaPixelId: string; metaTestEventCode: string; ga4Id: string }; hasCapiToken: boolean }) {
  const [state, action, pending] = useActionState<SettingsState, FormData>(saveTracking, {});
  return (
    <Card className="h-fit">
      <CardHeader title="Tracking & ads" description="Meta Pixel, Conversions API and Google Analytics" />
      <form action={action} className="space-y-4 p-5">
        <Field label="Meta Pixel ID" hint="Events Manager → Data sources → your pixel"><input name="metaPixelId" defaultValue={v.metaPixelId} placeholder="123456789012345" className={inputClass} /></Field>
        <Field label="Conversions API access token" hint={hasCapiToken ? "A token is saved. Leave empty to keep it, or paste a new one to replace it." : "Generate in Events Manager → Settings → Conversions API"}>
          <input name="metaCapiToken" type="password" autoComplete="off" placeholder={hasCapiToken ? "•••••••• (saved)" : ""} className={inputClass} />
        </Field>
        <Field label="Test event code" hint="Only while testing in Events Manager. Clear it before going live."><input name="metaTestEventCode" defaultValue={v.metaTestEventCode} placeholder="TEST12345" className={inputClass} /></Field>
        <Field label="Google Analytics 4 ID"><input name="ga4Id" defaultValue={v.ga4Id} placeholder="G-XXXXXXXXXX" className={inputClass} /></Field>
        <p className="rounded-xl bg-subtle p-3 text-xs leading-relaxed text-muted">
          Pixel and CAPI events (PageView, ViewContent, Lead, Purchase) switch on in the tracking phase. Saving IDs now is safe; nothing loads on the site yet.
        </p>
        <div className="flex items-center gap-4">
          <Button disabled={pending}>{pending ? "Saving…" : "Save"}</Button>
          <Status state={state} />
        </div>
      </form>
    </Card>
  );
}

export function SocialsForm({ values: v }: { values: { youtube: string[]; instagram: string[] } }) {
  const [state, action, pending] = useActionState<SettingsState, FormData>(saveSocials, {});
  const slots = (arr: string[]) => [0, 1, 2].map((i) => arr[i] ?? "");
  return (
    <Card className="h-fit lg:col-span-2">
      <CardHeader title="Socials section" description="The YouTube videos and Instagram reels shown on the home page. Paste up to 3 links each; leave a box empty to skip it." />
      <form action={action} className="grid gap-6 p-5 md:grid-cols-2">
        <div className="space-y-3">
          <p className="text-sm font-medium">YouTube videos</p>
          {slots(v.youtube).map((u, i) => (
            <input key={`yt${i}`} name="youtube" defaultValue={u} placeholder={`https://www.youtube.com/watch?v=… (video ${i + 1})`} className={inputClass} />
          ))}
        </div>
        <div className="space-y-3">
          <p className="text-sm font-medium">Instagram reels / posts</p>
          {slots(v.instagram).map((u, i) => (
            <input key={`ig${i}`} name="instagram" defaultValue={u} placeholder={`https://www.instagram.com/reel/… (reel ${i + 1})`} className={inputClass} />
          ))}
        </div>
        <div className="flex items-center gap-4 md:col-span-2">
          <Button disabled={pending}>{pending ? "Saving…" : "Save"}</Button>
          <Status state={state} />
        </div>
      </form>
    </Card>
  );
}
