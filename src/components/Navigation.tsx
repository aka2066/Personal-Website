"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const LINKS = [
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
  { href: "/#skills", label: "Skills" },
  { href: "/#contact", label: "Contact" },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "bg-zinc-950/80 backdrop-blur-md border-b border-white/5" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="font-mono text-sm font-semibold tracking-tight text-zinc-100">
          ryan<span className="text-emerald-400">.</span>rahrooh
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm text-zinc-400 transition hover:text-zinc-100">
              {l.label}
            </Link>
          ))}
          <a
            href="/Ryan_Rahrooh_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/15 px-4 py-1.5 text-sm font-medium text-zinc-100 transition hover:border-white/30 hover:bg-white/5"
          >
            Resume
          </a>
          <a
            href="mailto:ryan.rahrooh@outlook.com"
            className="-ml-4 rounded-full bg-emerald-400 px-4 py-1.5 text-sm font-medium text-zinc-950 transition hover:bg-emerald-300"
          >
            Get in touch
          </a>
        </div>

        <button
          onClick={() => setOpen((o) => !o)}
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-md md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className={`block h-px w-5 bg-zinc-200 transition ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
          <span className={`block h-px w-5 bg-zinc-200 transition ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/5 px-6 pb-6 md:hidden">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-zinc-300 hover:text-white"
            >
              {l.label}
            </Link>
          ))}
          <a href="/Ryan_Rahrooh_Resume.pdf" target="_blank" rel="noopener noreferrer" className="block py-3 text-emerald-400">
            Resume (PDF)
          </a>
        </div>
      )}
    </header>
  );
}
