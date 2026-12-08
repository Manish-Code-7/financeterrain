"use client";

import { useActionState, useMemo, useState } from "react";
import { createShortLink, type LinkState } from "@/app/admin/(panel)/marketing/actions";
import { Button, Card, CardHeader, Field, inputClass } from "./ui";
import { CopyButton } from "./copy-button";

const SOURCES = ["instagram", "facebook", "whatsapp", "youtube", "google", "linkedin", "email"];
const MEDIUMS = ["bio", "story", "reel", "post", "paid_social", "cpc", "broadcast", "dm", "email"];

// Preset combos for the most common placements.
const PRESETS: { label: string; source: string; medium: string }[] = [
  { label: "Instagram bio", source: "instagram", medium: "bio" },
  { label: "Instagram story", source: "instagram", medium: "story" },
  { label: "Meta ad", source: "facebook", medium: "paid_social" },
  { label: "WhatsApp broadcast", source: "whatsapp", medium: "broadcast" },
  { label: "YouTube description", source: "youtube", medium: "video" },
];

const clean = (s: string) => s.trim().toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9._-]/g, "");

export function UtmBuilder({ destinations, siteUrl }: { destinations: { group: string; items: [string, string][] }[]; siteUrl: string }) {
  const [destination, setDestination] = useState("/courses/sbl-full-course");
  const [source, setSource] = useState("instagram");
  const [medium, setMedium] = useState("bio");
  const [campaign, setCampaign] = useState("");
  const [content, setContent] = useState("");
  const [term, setTerm] = useState("");
  const [code, setCode] = useState("");
  const [state, action, pending] = useActionState<LinkState, FormData>(createShortLink, {});

  const url = useMemo(() => {
    const u = new URL(destination, siteUrl);
    const p: [string, string][] = [["utm_source", source], ["utm_medium", medium], ["utm_campaign", campaign], ["utm_content", content], ["utm_term", term]];
    for (const [k, v] of p) if (v) u.searchParams.set(k, v);
    return u.toString();
  }, [destination, source, medium, campaign, content, term, siteUrl]);

  return (
    <Card>
      <CardHeader title="Link builder" description="Pick where the link goes and where you’ll post it." />
      <form action={action} className="grid gap-6 p-5 lg:grid-cols-[1fr_380px]">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-wrap gap-2 sm:col-span-2">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => { setSource(p.source); setMedium(p.medium); }}
                className={`rounded-full border px-3 py-1 text-xs ${source === p.source && medium === p.medium ? "border-foreground bg-foreground text-background" : "border-line hover:border-foreground"}`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <Field label="Destination page" className="sm:col-span-2">
            <select name="destination" value={destination} onChange={(e) => setDestination(e.target.value)} className={inputClass}>
              {destinations.map((g) => (
                <optgroup key={g.group} label={g.group}>
                  {g.items.map(([path, label]) => <option key={path} value={path}>{label} ({path})</option>)}
                </optgroup>
              ))}
            </select>
          </Field>
          <Field label="Source" hint="Where: instagram, facebook…">
            <input name="utmSource" list="utm-sources" value={source} onChange={(e) => setSource(clean(e.target.value))} className={inputClass} />
          </Field>
          <Field label="Medium" hint="How: bio, story, paid_social…">
            <input name="utmMedium" list="utm-mediums" value={medium} onChange={(e) => setMedium(clean(e.target.value))} className={inputClass} />
          </Field>
          <Field label="Campaign" hint="e.g. sbl-mar27-launch" className="sm:col-span-2">
            <input name="utmCampaign" value={campaign} onChange={(e) => setCampaign(clean(e.target.value))} placeholder="sbl-mar27-launch" required className={inputClass} />
          </Field>
          <Field label="Content (optional)" hint="Which ad / creative, e.g. reel-time-mgmt">
            <input name="utmContent" value={content} onChange={(e) => setContent(clean(e.target.value))} className={inputClass} />
          </Field>
          <Field label="Term (optional)" hint="Audience or keyword">
            <input name="utmTerm" value={term} onChange={(e) => setTerm(clean(e.target.value))} className={inputClass} />
          </Field>
          <datalist id="utm-sources">{SOURCES.map((s) => <option key={s} value={s} />)}</datalist>
          <datalist id="utm-mediums">{MEDIUMS.map((s) => <option key={s} value={s} />)}</datalist>
        </div>

        <div className="space-y-4 rounded-2xl bg-subtle p-5">
          <div>
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-muted">Full tracked URL</p>
              <CopyButton text={url} />
            </div>
            <p className="mt-2 break-all font-mono text-[12px] leading-relaxed">{url}</p>
            {!campaign && <p className="mt-2 text-xs text-amber-700">Add a campaign name before using this link.</p>}
          </div>
          <div className="border-t border-line pt-4">
            <Field label="Short link (optional)" hint={`${siteUrl.replace(/^https?:\/\//, "")}/go/${code || "auto"}`}>
              <input name="code" value={code} onChange={(e) => setCode(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))} placeholder="sbl-bio" className={inputClass} />
            </Field>
            <Button disabled={pending || !campaign} className="mt-3 w-full">{pending ? "Creating…" : "Create short link"}</Button>
            {state.error && <p className="mt-2 text-sm text-red-700">{state.error}</p>}
            {state.code && !state.error && (
              <p className="mt-2 flex items-center gap-2 text-sm text-accent">
                Created /go/{state.code} <CopyButton text={`${siteUrl}/go/${state.code}`} />
              </p>
            )}
          </div>
        </div>
      </form>
    </Card>
  );
}
