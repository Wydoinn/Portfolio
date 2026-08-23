"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { profile, stats } from "@/lib/data";
import Magnetic from "./Magnetic";

const BOOT_LINES = [
  "$ whoami",
  `> ${profile.name.toLowerCase()} - ${profile.role.toLowerCase()}`,
  "$ focus --show",
  "> machine learning · deep learning · computer vision · genai",
  "$ status --check",
  `> ${profile.status}, based in ${profile.location.toLowerCase()}`,
];

export default function Hero() {
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (lineIndex >= BOOT_LINES.length) {
      const t = setTimeout(() => setDone(true), 0);
      return () => clearTimeout(t);
    }
    const current = BOOT_LINES[lineIndex];
    if (charIndex < current.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), 14 + Math.random() * 18);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setLineIndex((l) => l + 1);
      setCharIndex(0);
    }, 260);
    return () => clearTimeout(t);
  }, [charIndex, lineIndex]);

  return (
    <section id="top" className="relative z-10 pt-40 pb-28 px-5 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <div className="font-mono text-xs sm:text-sm text-muted border border-line rounded-lg bg-surface/60 card-grain overflow-hidden">
          <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-line bg-surface2/60">
            <span className="h-2.5 w-2.5 rounded-full bg-danger/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber2/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-teal/70" />
            <span className="ml-3 text-[11px] text-muted/80">boot.log</span>
          </div>
          <div className="px-4 sm:px-5 py-4 min-h-[10.5rem] leading-relaxed">
            {BOOT_LINES.slice(0, lineIndex).map((l, i) => (
              <div key={i} className={l.startsWith(">") ? "text-teal" : "text-ink"}>
                {l}
              </div>
            ))}
            {lineIndex < BOOT_LINES.length && (
              <div className={BOOT_LINES[lineIndex].startsWith(">") ? "text-teal" : "text-ink"}>
                {BOOT_LINES[lineIndex].slice(0, charIndex)}
                <span className="inline-block w-[7px] h-[1em] align-middle bg-amber ml-0.5 animate-blink" />
              </div>
            )}
          </div>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={done ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 text-4xl sm:text-6xl font-mono font-bold tracking-tight text-ink text-glow"
        >
          {profile.name}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={done ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 max-w-xl text-base sm:text-lg text-muted"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={done ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex flex-wrap gap-3"
        >
          <Magnetic>
            <a
              href="#projects"
              className="px-5 py-2.5 rounded-full bg-amber text-bg font-mono text-sm font-medium hover:bg-amber2 transition-colors"
            >
              view work
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#contact"
              className="px-5 py-2.5 rounded-full border border-line font-mono text-sm text-ink hover:border-amber hover:text-amber transition-colors"
            >
              let&apos;s talk
            </a>
          </Magnetic>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={done ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-px bg-line border border-line rounded-lg overflow-hidden font-mono"
        >
          {stats.map((s) => (
            <div key={s.label} className="bg-surface px-4 py-4">
              <dt className="text-[11px] uppercase tracking-wide text-muted">{s.label}</dt>
              <dd className="mt-1 text-lg text-amber">{s.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
