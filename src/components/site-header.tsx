import Link from "next/link";
import { nav, whatsappLink } from "@/lib/site";
import { getSite } from "@/lib/data";
import { Container, buttonClass } from "./ui";
import { MobileMenu } from "./mobile-menu";
import { LogoMark } from "./logo-mark";

export function Logo() {
  // Mark + wordmark. Placeholder until Dileep sends the final logo files.
  return (
    <Link href="/" className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight" aria-label="Finance Terrain home">
      <LogoMark />
      <span>
        Finance<span className="text-accent"> Terrain</span>
      </span>
    </Link>
  );
}

export async function SiteHeader() {
  const site = await getSite();
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-7 text-sm text-muted md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition-colors hover:text-foreground">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={whatsappLink(site.whatsapp)} target="_blank" rel="noopener noreferrer" className={buttonClass("primary", "hidden px-5 py-2 sm:inline-flex")}>
            WhatsApp {site.tutor.split(" ")[0]}
          </a>
          {/* Mobile menu without client JS */}
          <MobileMenu>
            <summary className="flex size-10 cursor-pointer list-none items-center justify-center rounded-full border border-line [&::-webkit-details-marker]:hidden" aria-label="Open menu">
              <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
                <path d="M3 6h14M3 10h14M3 14h14" strokeLinecap="round" className="group-open:hidden" />
                <path d="M5 5l10 10M15 5L5 15" strokeLinecap="round" className="hidden group-open:block" />
              </svg>
            </summary>
            <div className="absolute right-0 mt-2 w-[min(18rem,calc(100vw-2.5rem))] rounded-2xl border border-line bg-background p-2 shadow-lg">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} className="block rounded-xl px-4 py-3 text-[15px] hover:bg-subtle">
                  {item.label}
                </Link>
              ))}
              <a href={whatsappLink(site.whatsapp)} target="_blank" rel="noopener noreferrer" className="mt-1 block rounded-xl bg-foreground px-4 py-3 text-[15px] text-background">
                WhatsApp {site.tutor.split(" ")[0]}
              </a>
            </div>
          </MobileMenu>
        </div>
      </Container>
    </header>
  );
}
