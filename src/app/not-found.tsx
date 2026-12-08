import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-32 text-center">
      <p className="font-mono text-sm text-accent">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">This page doesn’t exist.</h1>
      <Link href="/" className="mt-8 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background hover:bg-accent">
        Back to home
      </Link>
    </main>
  );
}
