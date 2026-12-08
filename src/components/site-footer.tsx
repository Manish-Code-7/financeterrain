import Link from "next/link";
import { whatsappLink } from "@/lib/site";
import { getCourses, getSite } from "@/lib/data";
import { Container } from "./ui";
import { Logo } from "./site-header";

export async function SiteFooter() {
  const [site, courses] = await Promise.all([getSite(), getCourses()]);
  return (
    <footer className="border-t border-line bg-subtle">
      <Container className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-muted">{site.description}</p>
        </div>
        <FooterCol title="Courses">
          {courses.map((c) => (
            <Link key={c.slug} href={`/courses/${c.slug}`}>{c.title}</Link>
          ))}
        </FooterCol>
        <FooterCol title="Learn">
          <Link href="/blog">Blog</Link>
          <Link href="/free-resources">Free resources</Link>
          <Link href="/results">Results</Link>
          <Link href="/about">About Dileep</Link>
        </FooterCol>
        <FooterCol title="Contact">
          <a href={whatsappLink(site.whatsapp)} target="_blank" rel="noopener noreferrer">WhatsApp {site.phone}</a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
          <span>{site.address}</span>
        </FooterCol>
      </Container>
      <Container className="flex flex-col gap-3 border-t border-line py-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {site.name}. All rights reserved.</p>
        <div className="flex gap-5">
          <Link href="/privacy" className="hover:text-foreground">Privacy</Link>
          <Link href="/terms" className="hover:text-foreground">Terms</Link>
          <Link href="/refund" className="hover:text-foreground">Refund policy</Link>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-sm font-medium">{title}</p>
      <div className="mt-4 flex flex-col gap-2.5 text-sm text-muted [&_a:hover]:text-foreground">{children}</div>
    </div>
  );
}
