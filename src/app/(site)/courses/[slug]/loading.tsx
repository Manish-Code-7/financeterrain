import { Container } from "@/components/ui";

export default function Loading() {
  return (
    <Container className="py-20">
      <div className="h-4 w-24 animate-pulse rounded bg-subtle" />
      <div className="mt-5 h-14 w-2/3 animate-pulse rounded-xl bg-subtle" />
      <div className="mt-6 h-5 w-1/2 animate-pulse rounded bg-subtle" />
    </Container>
  );
}
