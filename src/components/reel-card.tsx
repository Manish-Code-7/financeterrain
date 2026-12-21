"use client";

import { useState } from "react";

// Instagram reel tile: full-bleed cover, play button, opens the reel on Instagram.
export function ReelCard({ code, index }: { code: string; index: number }) {
  const [failed, setFailed] = useState(false);
  return (
    <a
      href={`https://www.instagram.com/reel/${code}/`}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block aspect-[9/16] overflow-hidden rounded-3xl bg-foreground shadow-[0_24px_48px_-28px_rgba(3,43,58,0.6)]"
      style={{ backgroundImage: "radial-gradient(80% 60% at 100% 0%, rgba(0,100,148,0.55), transparent 70%)" }}
      aria-label={`Watch reel ${index + 1} on Instagram`}
    >
      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element -- proxied remote cover
        <img
          src={`/api/ig/${code}`}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
          className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      )}
      <span className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/10 to-transparent" aria-hidden />
      <span className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-background/90 shadow-lg backdrop-blur transition-transform duration-300 group-hover:scale-110" aria-hidden>
        <svg viewBox="0 0 24 24" className="ml-0.5 size-5 text-foreground" fill="currentColor"><path d="M8 5.5v13l11-6.5z" /></svg>
      </span>
      <span className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 text-sm font-medium text-background">
        <span>Watch reel</span>
        <span className="transition-transform group-hover:translate-x-0.5" aria-hidden>↗</span>
      </span>
    </a>
  );
}
