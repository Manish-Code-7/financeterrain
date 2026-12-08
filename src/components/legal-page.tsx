import { getSite } from "@/lib/data";
import { Container, PageHeader } from "./ui";

// DRAFT legal text. Dileep must review and approve before launch (Razorpay checks these pages).
export async function LegalPage({ title, sections }: { title: string; sections: { h: string; p: string }[] }) {
  const site = await getSite();
  return (
    <>
      <PageHeader eyebrow="Legal" title={title} intro={`Last updated: December 2026 · ${site.name}`} />
      <Container className="max-w-2xl py-16">
        <div className="prose-min">
          {sections.map((s) => (
            <section key={s.h}>
              <h2>{s.h}</h2>
              <p>{s.p}</p>
            </section>
          ))}
          <h2>Contact</h2>
          <p>
            Questions about this policy: {site.email} · {site.phone} · {site.address}
          </p>
        </div>
      </Container>
    </>
  );
}
