import type { Metadata } from "next";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Admin login", robots: { index: false, follow: false } };

export default function LoginPage() {
  return (
    <main className="flex flex-1 items-center justify-center bg-subtle px-5 py-20">
      <div className="w-full max-w-sm rounded-3xl border border-line bg-background p-8 shadow-sm">
        <p className="text-base font-semibold tracking-tight">
          Finance<span className="text-accent"> Terrain</span>
        </p>
        <h1 className="font-display mt-6 text-4xl">Admin</h1>
        <p className="mt-1 text-sm text-muted">Sign in to manage the website.</p>
        <LoginForm />
      </div>
    </main>
  );
}
