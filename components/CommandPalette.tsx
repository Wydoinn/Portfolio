"use client";

import { useEffect, useState } from "react";
import { profile, currentProject } from "@/lib/data";

const commands = [
  { label: currentProject.name, href: currentProject.repo, group: "project" },
  { label: "Go to Work", href: "/#projects", group: "navigate" },
  { label: "Go to Experience", href: "/#experience", group: "navigate" },
  { label: "Go to Pipeline", href: "/#pipeline", group: "navigate" },
  { label: "Go to Stack", href: "/#stack", group: "navigate" },
  { label: "Go to Contact", href: "/#contact", group: "navigate" },
  { label: "Open Resume", href: "/resume", group: "navigate" },
  {
    label: "Email Santhosh",
    href: `mailto:${profile.email}`,
    group: "connect",
  },
  { label: "GitHub", href: profile.github, group: "connect" },
  { label: "Kaggle", href: profile.kaggle, group: "connect" },
  { label: "X / Twitter", href: profile.x, group: "connect" },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);

  const filtered = commands.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase()),
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
        setQuery("");
        setIndex(0);
      }
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (href: string) => {
    if (href.startsWith("http") || href.startsWith("mailto:")) {
      window.open(href, href.startsWith("mailto:") ? "_self" : "_blank");
    } else {
      window.location.href = href;
    }
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-start justify-center bg-bg/80 backdrop-blur-sm px-4 pt-[14vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl border border-line bg-surface shadow-2xl shadow-black/60 font-mono"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="text-muted text-sm">›</span>
          <input
            autoFocus
            aria-label="Search commands"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setIndex((i) => Math.min(i + 1, filtered.length - 1));
              }
              if (e.key === "ArrowUp") {
                e.preventDefault();
                setIndex((i) => Math.max(i - 1, 0));
              }
              if (e.key === "Enter" && filtered[index])
                go(filtered[index].href);
            }}
            placeholder="Type a command or search…"
            className="w-full bg-transparent text-sm text-ink placeholder:text-muted outline-none"
          />
          <kbd className="text-[10px] text-muted border border-line rounded px-1.5 py-0.5">
            esc
          </kbd>
        </div>
        <ul className="max-h-72 overflow-y-auto py-2">
          {filtered.length === 0 && (
            <li className="px-4 py-3 text-sm text-muted">no matches</li>
          )}
          {filtered.map((c, i) => (
            <li key={c.label}>
              <button
                type="button"
                onClick={() => go(c.href)}
                onMouseEnter={() => setIndex(i)}
                className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-sm transition-colors ${
                  i === index
                    ? "bg-amber/10 text-amber"
                    : "text-ink hover:bg-surface2"
                }`}
              >
                <span>{c.label}</span>
                <span className="text-[10px] text-muted uppercase">
                  {c.group}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
