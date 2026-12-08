// First-touch / last-touch marketing attribution stored in a first-party cookie.
// Written by proxy.ts on every page view, read when a lead or payment is saved.

export const ATTR_COOKIE = "ft_attr";
export const ATTR_MAX_AGE = 60 * 60 * 24 * 90; // 90 days

export type Touch = {
  source?: string;
  medium?: string;
  campaign?: string;
  content?: string;
  term?: string;
  at: string; // ISO time
};

export type Attribution = {
  first?: Touch;
  last?: Touch;
  fbclid?: string;
  gclid?: string;
  landingPage?: string;
  referrer?: string;
};

const clip = (v: string | null | undefined, n = 200) => (v ? v.slice(0, n) : undefined);

export function parseAttribution(raw: string | undefined): Attribution {
  if (!raw) return {};
  try {
    const v = JSON.parse(raw);
    return typeof v === "object" && v ? (v as Attribution) : {};
  } catch {
    return {};
  }
}

/** Merge a new page view into the stored attribution. Returns null when nothing changed. */
export function updateAttribution(
  current: Attribution,
  url: URL,
  referrer: string | null,
  ownHost: string,
): Attribution | null {
  const p = url.searchParams;
  const utm: Omit<Touch, "at"> = {
    source: clip(p.get("utm_source")),
    medium: clip(p.get("utm_medium")),
    campaign: clip(p.get("utm_campaign")),
    content: clip(p.get("utm_content")),
    term: clip(p.get("utm_term")),
  };
  const fbclid = clip(p.get("fbclid"), 500);
  const gclid = clip(p.get("gclid"), 500);
  const hasUtm = Object.values(utm).some(Boolean);

  // External referrer with no UTMs (e.g. Google search) counts as a touch too.
  let refTouch: Omit<Touch, "at"> | null = null;
  if (!hasUtm && referrer) {
    try {
      const host = new URL(referrer).hostname.replace(/^www\./, "");
      if (host && host !== ownHost.replace(/^www\./, "")) refTouch = { source: host, medium: "referral" };
    } catch {}
  }
  if (!hasUtm && fbclid && !refTouch) refTouch = { source: "facebook", medium: "paid_social" };

  const touchData = hasUtm ? utm : refTouch;
  const isFirstVisit = !current.first && !current.landingPage;
  if (!touchData && !fbclid && !gclid && !isFirstVisit) return null;

  const now = new Date().toISOString();
  const next: Attribution = { ...current };
  if (touchData) {
    const touch = { ...touchData, at: now };
    next.first ??= touch;
    next.last = touch;
  }
  if (fbclid) next.fbclid = fbclid;
  if (gclid) next.gclid = gclid;
  if (isFirstVisit) {
    next.landingPage = clip(url.pathname + url.search, 300);
    next.referrer = clip(referrer, 300);
    next.first ??= { source: "direct", medium: "none", at: now };
  }
  return next;
}

/** Meta's _fbc format: fb.1.<timestamp>.<fbclid> */
export function fbcFromFbclid(fbclid?: string) {
  return fbclid ? `fb.1.${Date.now()}.${fbclid}` : undefined;
}
