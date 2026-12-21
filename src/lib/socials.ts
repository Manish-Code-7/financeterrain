// Socials section: 3 YouTube videos + 3 Instagram reels/posts, edited in Admin → Settings.

export type SocialsSettings = { youtube: string[]; instagram: string[] };

export const socialsDefaults: SocialsSettings = {
  // SBL videos from youtube.com/@dileep2026acca (Dec 2026). Replace from the admin.
  youtube: [
    "https://www.youtube.com/watch?v=tLnmsootOko",
    "https://www.youtube.com/watch?v=SFIi0PkEvEw",
    "https://www.youtube.com/watch?v=YQFTctcAuL8",
  ],
  // Latest public posts on @finance.terrain (Dec 2026). Replace from the admin.
  instagram: [
    "https://www.instagram.com/p/DgC2dXuPJZa/",
    "https://www.instagram.com/p/Dft5SJBPCER/",
    "https://www.instagram.com/p/DfrfyX5vZtv/",
  ],
};

/** YouTube video id from watch, youtu.be, shorts, embed or live URLs. */
export function youtubeId(url: string): string | null {
  try {
    const u = new URL(url.trim());
    const host = u.hostname.replace(/^www\.|^m\./, "");
    let id: string | null = null;
    if (host === "youtu.be") id = u.pathname.slice(1);
    else if (host === "youtube.com" || host === "youtube-nocookie.com") {
      id = u.searchParams.get("v") ?? u.pathname.match(/^\/(?:shorts|embed|live)\/([^/?]+)/)?.[1] ?? null;
    }
    return id && /^[A-Za-z0-9_-]{6,20}$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

/** Instagram post/reel shortcode from /p/, /reel/ or /reels/ URLs. */
export function instagramCode(url: string): string | null {
  try {
    const u = new URL(url.trim());
    if (!/(^|\.)instagram\.com$/.test(u.hostname)) return null;
    const code = u.pathname.match(/^\/(?:[^/]+\/)?(?:p|reel|reels|tv)\/([A-Za-z0-9_-]{5,40})/)?.[1];
    return code ?? null;
  } catch {
    return null;
  }
}
