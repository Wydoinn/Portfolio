"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { profile } from "@/lib/data";
import Icon from "./Icon";

const links = [
  ["projects", "Work"],
  ["experience", "Experience"],
  ["stack", "Stack"],
  ["contact", "Contact"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="mast"
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap bar">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <Image src="/favicon.svg?v=2" width={29} height={29} alt="" />
          {profile.name}
        </a>
        <div className="flex items-center gap-3">
          <Link href="/resume" className="btn" onClick={() => setOpen(false)}>
            Resume <Icon name="arrow" size={15} />
          </Link>
          <button
            ref={toggle}
            aria-label="Toggle navigation"
            aria-expanded={open}
            aria-controls="links"
            className="p-3 md:hidden"
            onClick={() => setOpen(!open)}
          >
            <Icon name={open ? "close" : "menu"} size={21} />
          </button>
        </div>
        <nav id="links" className={open ? "expanded" : ""}>
          {links.map(([id, text]) => (
            <a key={id} href={"#" + id} onClick={() => setOpen(false)}>
              {text}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
