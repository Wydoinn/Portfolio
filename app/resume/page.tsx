import type { Metadata } from "next";
import Link from "next/link";
import Resume from "@/components/Resume";
import { profile } from "@/lib/data";

export const metadata: Metadata = {
  title: "Santhosh - Portfolio",
  description: `Resume for ${profile.name}`,
};

export default function ResumePage() {
  return (
    <main className="pt-14">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-bg/80 backdrop-blur">
        <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5 font-mono text-sm sm:px-8">
          <Link href="/" className="text-ink transition-colors hover:text-amber">
            <span className="text-muted">~/</span>
            {profile.name.toLowerCase()}
          </Link>

          <Link
            href="/"
            className="inline-flex items-center rounded-full border border-line px-4 py-2 font-mono text-xs text-muted transition-colors hover:border-amber hover:text-amber"
          >
            ← back home
          </Link>
        </nav>
      </header>
      <Resume />
    </main>
  );
}
