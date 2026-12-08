"use client";

import { useState } from "react";

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className="rounded-md border border-line px-2 py-0.5 text-xs text-muted hover:border-foreground hover:text-foreground"
    >
      {copied ? "Copied ✓" : label}
    </button>
  );
}
