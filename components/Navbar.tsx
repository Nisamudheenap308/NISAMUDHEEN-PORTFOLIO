"use client";

import { useState } from "react";
import { Menu, X, Download } from "lucide-react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#technology", label: "Technology" },
  { href: "#expertise", label: "Expertise" },
  { href: "#contact", label: "Contact" },
];

export function Navbar({ cvHref }: { cvHref: string | null }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gold/15 bg-navy/90 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#home" className="font-serif text-lg tracking-[0.18em] text-ivory">
          N<span className="text-gold">.</span>A
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-sm text-silver transition-colors hover:text-gold">
                {l.label}
              </a>
            </li>
          ))}
          {cvHref && (
            <li>
              <a
                href={cvHref}
                download
                className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-navy transition hover:bg-ivory"
              >
                <Download size={15} aria-hidden="true" /> Download CV
              </a>
            </li>
          )}
        </ul>

        <button
          className="rounded p-2 text-ivory md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="space-y-1 border-t border-gold/15 bg-navy px-5 pb-5 pt-3 md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded px-2 py-3 text-silver hover:text-gold"
              >
                {l.label}
              </a>
            </li>
          ))}
          {cvHref && (
            <li>
              <a
                href={cvHref}
                download
                className="mt-2 inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-sm font-semibold text-navy"
              >
                <Download size={15} aria-hidden="true" /> Download CV
              </a>
            </li>
          )}
        </ul>
      )}
    </header>
  );
}
