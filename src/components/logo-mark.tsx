// Finance Terrain brand mark: a rising "terrain" line (progress / growth) on navy.
// Placeholder until Dileep's final logo arrives; swap this one component to rebrand everywhere.
export function LogoMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect width="32" height="32" rx="9" fill="#032b3a" />
      <path d="M6.5 22.5 12.5 15l4.5 4.5L25.5 10" fill="none" stroke="#7fc8e3" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M20 10h5.5v5.5" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
