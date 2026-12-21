// Default site settings. The live values are edited in /admin/settings (Setting table, key "site").

export type SiteSettings = {
  name: string;
  tutor: string;
  description: string;
  email: string;
  phone: string;
  whatsapp: string; // digits only, with country code
  address: string;
  instagram: string;
  youtube: string;
  enrollmentBadge: string;
  lmsUrl: string; // Dileep's existing learning platform
};

export const siteDefaults: SiteSettings = {
  name: "Finance Terrain",
  tutor: "Dileep Chandra Nagiri",
  description:
    "Online ACCA SBL classes by Dileep Chandra Nagiri, ACCA Affiliate: full course, question practice and mocks built around the pre-seen, with 1:1 Zoom feedback.",
  email: "chandradileep623@gmail.com",
  phone: "+91 89198 10267",
  whatsapp: "918919810267",
  address: "Nagarabhavi, Bengaluru, Karnataka 560072, India",
  instagram: "https://www.instagram.com/finance.terrain/",
  youtube: "https://www.youtube.com/@dileep2026acca",
  enrollmentBadge: "Now enrolling · March 2027",
  lmsUrl: "",
};

// Tracking settings (Setting key "tracking").
export type TrackingSettings = {
  metaPixelId: string;
  metaCapiToken: string; // server-only, never sent to the browser
  metaTestEventCode: string;
  ga4Id: string;
};

export const trackingDefaults: TrackingSettings = {
  metaPixelId: "",
  metaCapiToken: "",
  metaTestEventCode: "",
  ga4Id: "",
};

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://financeterrain.com";

export function whatsappLink(number: string, message = "Hi Dileep, I'd like to know more about your ACCA courses.") {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { href: "/courses", label: "Courses" },
  { href: "/courses/sbl-mocks", label: "SBL Mocks" },
  { href: "/results", label: "Results" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
