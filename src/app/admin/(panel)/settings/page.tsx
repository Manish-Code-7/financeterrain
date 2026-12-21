import { FULL_ACCESS, requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { siteDefaults, trackingDefaults, type SiteSettings, type TrackingSettings } from "@/lib/site";
import { PageTitle } from "@/components/admin/ui";
import { SiteSettingsForm, SocialsForm, TrackingForm } from "@/components/admin/settings-forms";
import { socialsDefaults, type SocialsSettings } from "@/lib/socials";

// Admin pages render per request behind login; no instant-navigation shell needed.
export const instant = false;

export const metadata = { title: "Settings" };

export default async function SettingsPage() {
  await requireUser(FULL_ACCESS);
  const rows = await db.setting.findMany({ where: { key: { in: ["site", "tracking", "socials"] } } });
  const get = <T,>(key: string, d: T): T => ({ ...d, ...((rows.find((r) => r.key === key)?.value as Partial<T>) ?? {}) });
  const site = get<SiteSettings>("site", siteDefaults);
  const tracking = get<TrackingSettings>("tracking", trackingDefaults);
  const socials = get<SocialsSettings>("socials", socialsDefaults);

  return (
    <>
      <PageTitle title="Settings" description="Contact details, links and tracking used across the website." />
      <div className="grid gap-6 lg:grid-cols-2">
        <SiteSettingsForm values={site} />
        <TrackingForm
          values={{ metaPixelId: tracking.metaPixelId, metaTestEventCode: tracking.metaTestEventCode, ga4Id: tracking.ga4Id }}
          hasCapiToken={!!tracking.metaCapiToken}
        />
        <SocialsForm values={socials} />
      </div>
    </>
  );
}
