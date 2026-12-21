import { getSite, getSocials, getYouTubeTitle } from "@/lib/data";
import { instagramCode, youtubeId } from "@/lib/socials";
import { Container, Section, SectionHeading } from "./ui";
import { YouTubeLite } from "./youtube-lite";
import { ReelCard } from "./reel-card";

export async function SocialsSection() {
  const [site, socials] = await Promise.all([getSite(), getSocials()]);
  const videos = socials.youtube.map(youtubeId).filter((x): x is string => !!x).slice(0, 3);
  const reels = socials.instagram.map(instagramCode).filter((x): x is string => !!x).slice(0, 3);
  if (videos.length === 0 && reels.length === 0) return null;
  const titles = await Promise.all(videos.map(getYouTubeTitle));

  return (
    <Section className="border-t border-line">
      <Container>
        <SectionHeading
          eyebrow="Socials"
          title="Learn with Dileep, for free"
          intro={`Quick SBL tips, pre-seen breakdowns and answer-writing advice. Follow along on ${[videos.length && "YouTube", reels.length && "Instagram"].filter(Boolean).join(" and ")}.`}
        />

        {videos.length > 0 && (
          <div className="mt-14 rounded-[2rem] bg-subtle p-6 sm:p-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-background text-accent shadow-sm">
                  <YouTubeIcon />
                </span>
                <div>
                  <p className="text-sm text-muted">YouTube</p>
                  <p className="font-display text-3xl leading-tight">Free SBL lessons</p>
                </div>
              </div>
              {site.youtube && (
                <a href={site.youtube} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-colors hover:bg-accent">
                  Subscribe on YouTube <span aria-hidden>↗</span>
                </a>
              )}
            </div>
            {/* Swipeable on phones, 3-up from tablet */}
            <div className="-mx-6 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden">
              {videos.map((id, i) => (
                <figure key={id} className="w-[82%] shrink-0 snap-start sm:w-auto">
                  <div className="relative aspect-video overflow-hidden rounded-2xl bg-foreground shadow-[0_24px_48px_-28px_rgba(3,43,58,0.6)]">
                    <YouTubeLite id={id} title={titles[i] ?? `Finance Terrain video ${i + 1}`} />
                  </div>
                  {titles[i] && <figcaption className="mt-3 line-clamp-2 text-sm font-medium leading-snug">{titles[i]}</figcaption>}
                </figure>
              ))}
            </div>
          </div>
        )}

        {reels.length > 0 && (
          <div className="mt-14 grid items-center gap-10 rounded-[2rem] bg-subtle p-6 sm:p-10 lg:grid-cols-[minmax(0,280px)_1fr]">
            <div>
              <span className="flex size-12 items-center justify-center rounded-2xl bg-background text-accent shadow-sm">
                <InstagramIcon />
              </span>
              <p className="mt-5 text-sm text-muted">Instagram</p>
              <p className="font-display text-3xl">@{handleFrom(site.instagram)}</p>
              <p className="mt-3 leading-relaxed text-muted">Short reels on SBL exam technique, time management and mock feedback.</p>
              {site.instagram && (
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-colors hover:bg-accent">
                  Follow on Instagram <span aria-hidden>↗</span>
                </a>
              )}
            </div>
            {/* Swipeable on phones, 3-up grid from tablet */}
            <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden">
              {reels.map((code, i) => (
                <div key={code} className="w-[62%] shrink-0 snap-start sm:w-auto">
                  <ReelCard code={code} index={i} />
                </div>
              ))}
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden>
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

function handleFrom(url: string) {
  return url.replace(/^https?:\/\/(www\.)?instagram\.com\//, "").replace(/\/.*$/, "") || "finance.terrain";
}
