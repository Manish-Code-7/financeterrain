"use client";

import { useState } from "react";

// Thumbnail first; the YouTube player (and its cookies/scripts) loads only after a click.
export function YouTubeLite({ id, title }: { id: string; title: string }) {
  const [play, setPlay] = useState(false);
  if (play) {
    return (
      <iframe
        className="absolute inset-0 size-full"
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }
  return (
    <button type="button" onClick={() => setPlay(true)} className="group absolute inset-0 size-full" aria-label={`Play: ${title}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- remote thumbnail, no optimisation needed */}
      <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
      <span className="absolute inset-0 bg-gradient-to-t from-foreground/50 to-transparent" />
      <span className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-background/95 shadow-lg transition-transform group-hover:scale-110">
        <svg viewBox="0 0 24 24" className="ml-1 size-6 text-foreground" fill="currentColor" aria-hidden><path d="M8 5.5v13l11-6.5z" /></svg>
      </span>
    </button>
  );
}
