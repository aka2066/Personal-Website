"use client";

import React from "react";
import { motion } from "framer-motion";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

const STATS = [
  { value: "2,000+", label: "commits shipped since 2025" },
  { value: "10,000+", label: "users on CoAuthor.ai" },
  { value: "178s → 1.6s", label: "slowest query, after a rewrite" },
];

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Background: faint grid fading out, plus a soft glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.04)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-emerald-500/15 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-36 md:pb-32 md:pt-44">
        <motion.div {...fade(0)} className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Software Engineer · Orlando, FL
        </motion.div>

        <motion.h1 {...fade(0.08)} className="max-w-4xl text-5xl font-semibold tracking-tight text-white md:text-7xl">
          Ryan Rahrooh
        </motion.h1>

        <motion.p {...fade(0.16)} className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400 md:text-xl">
          I build AI products and the data platforms behind them, from LLM agents and RAG to AWS pipelines and the
          dashboards teams run on. Currently engineering at{" "}
          <span className="text-zinc-100">Altercall</span>.
        </motion.p>

        <motion.div {...fade(0.24)} className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="rounded-full bg-emerald-400 px-6 py-3 text-sm font-medium text-zinc-950 transition hover:bg-emerald-300"
          >
            View my work
          </a>
          <a
            href="/Ryan_Rahrooh_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-zinc-100 transition hover:border-white/30 hover:bg-white/5"
          >
            Resume
          </a>
          <div className="ml-2 flex items-center gap-1">
            <a href="https://github.com/aka2066" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-full p-2.5 text-zinc-400 transition hover:bg-white/5 hover:text-white">
              <GitHubIcon className="h-5 w-5" />
            </a>
            <a href="https://www.linkedin.com/in/ryan-rahrooh/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-full p-2.5 text-zinc-400 transition hover:bg-white/5 hover:text-white">
              <LinkedInIcon className="h-5 w-5" />
            </a>
            <a href="mailto:ryan.rahrooh@outlook.com" aria-label="Email" className="rounded-full p-2.5 text-zinc-400 transition hover:bg-white/5 hover:text-white">
              <MailIcon className="h-5 w-5" />
            </a>
          </div>
        </motion.div>

        <motion.dl {...fade(0.32)} className="mt-16 grid max-w-3xl grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-3">
          {STATS.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-mono text-2xl font-semibold text-white">{s.value}</dd>
              <dd className="mt-1 text-sm text-zinc-500">{s.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
