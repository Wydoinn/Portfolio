"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { profile } from "@/lib/data";

const links = [
  { href: "#projects", label: "work" },
  { href: "#experience", label: "experience" },
  { href: "#testimonials", label: "testimonials" },
  { href: "#pipeline", label: "systems" },
  { href: "#stack", label: "stack" },
  { href: "#contact", label: "contact" },
];

export default function Nav() {
  const [active, setActive] = useState<string>("");
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector<HTMLElement>(l.href))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));

    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > lastY.current && y > 120);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 border-b border-line/70 bg-bg/80 backdrop-blur transition-transform duration-300 ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <nav className="mx-auto max-w-5xl px-5 sm:px-8 h-14 flex items-center justify-between font-mono text-sm">
        <Link href="/" className="text-ink hover:text-amber transition-colors">
          <span className="text-muted">~/</span>
          {profile.name.toLowerCase()}
        </Link>

        <ul className="hidden sm:flex items-center gap-6 text-muted">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`relative transition-colors hover:text-amber ${
                  active === l.href ? "text-amber" : ""
                }`}
              >
                {l.label}
                {active === l.href && (
                  <span className="absolute -bottom-[9px] left-0 right-0 h-px bg-amber" />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new KeyboardEvent("keydown", { key: "k", metaKey: true }))}
            className="hidden sm:flex items-center gap-1.5 text-xs px-3 py-1.5 border border-line rounded-full text-muted hover:border-amber hover:text-amber transition-colors"
          >
            search <kbd className="text-[10px] border border-line rounded px-1 py-0.5">⌘K</kbd>
          </button>
          <a
            href="/resume"
            className="hidden sm:inline-block text-xs px-3 py-1.5 border border-line rounded-full hover:border-amber hover:text-amber transition-colors"
          >
            resume.pdf
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((v) => !v)}
            className="sm:hidden text-muted hover:text-amber transition-colors"
          >
            {menuOpen ? "close" : "menu"}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="sm:hidden border-t border-line bg-bg/95 px-5 py-4 flex flex-col gap-4 font-mono text-sm">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className={`transition-colors hover:text-amber ${active === l.href ? "text-amber" : "text-muted"}`}
            >
              {l.label}
            </a>
          ))}
          <a href="/resume" className="text-muted hover:text-amber transition-colors">
            resume.pdf
          </a>
        </div>
      )}
    </header>
  );
}
