"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { projects, githubAccounts, type Category, type Project } from "../data/projects";
import SectionHeading from "./SectionHeading";
import { ArrowUpRightIcon, GitHubIcon, LockIcon } from "./Icons";

const FILTERS: ("All" | Category)[] = ["All", "AI", "Full-Stack", "Cloud & Data", "Mobile", "Research"];

// Soft tint used for project headers that have no screenshot
const tint: Record<Project["accent"], string> = {
  blue: "from-sky-500/25",
  emerald: "from-emerald-500/25",
  violet: "from-violet-500/25",
  amber: "from-amber-500/25",
  rose: "from-rose-500/25",
  cyan: "from-cyan-500/25",
  slate: "from-zinc-400/20",
};

function Header({ project, tall }: { project: Project; tall: boolean }) {
  const h = tall ? "h-56 md:h-64" : "h-44";
  if (project.image) {
    return (
      <div className={`relative ${h} overflow-hidden border-b border-white/10 bg-zinc-900`}>
        <Image
          src={project.image}
          alt={project.imageAlt ?? `${project.title} screenshot`}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 to-transparent" />
      </div>
    );
  }
  return (
    <div className={`relative ${h} overflow-hidden border-b border-white/10 bg-gradient-to-br ${tint[project.accent]} via-zinc-900 to-zinc-950`}>
      <div
        aria-hidden
        className="absolute inset-0 [background-image:radial-gradient(rgb(255_255_255/0.08)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <p className="absolute left-6 top-5 font-mono text-xs uppercase tracking-widest text-zinc-400">
        {project.org ?? "Personal project"}
      </p>
      <p
        aria-hidden
        className="absolute -bottom-6 right-4 select-none text-[7rem] font-bold leading-none tracking-tighter text-white/[0.07]"
      >
        {project.title
          .split(/[\s:&]+/)
          .filter((w) => /^[A-Za-z0-9]/.test(w))
          .slice(0, 2)
          .map((w) => w[0])
          .join("")}
      </p>
    </div>
  );
}

function ProjectCard({ project, wide }: { project: Project; wide: boolean }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/40 transition hover:border-white/20 ${
        wide ? "lg:col-span-2" : ""
      }`}
    >
      <Header project={project} tall={wide} />

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-zinc-500">
          {project.period && <span>{project.period}</span>}
          {project.isPrivate && (
            <span className="inline-flex items-center gap-1 rounded-full border border-white/10 px-2 py-0.5 text-zinc-400">
              <LockIcon /> Private codebase
            </span>
          )}
          {project.stat && <span className="text-emerald-400/90">{project.stat}</span>}
        </div>

        <h3 className="mt-3 text-xl font-semibold text-white">{project.title}</h3>
        <p className="mt-2 leading-relaxed text-zinc-400">{project.summary}</p>

        <ul className={`mt-4 space-y-2 ${wide ? "md:columns-2 md:gap-8" : ""}`}>
          {project.highlights.map((h) => (
            <li key={h} className="relative mb-2 break-inside-avoid pl-4 text-sm leading-relaxed text-zinc-300">
              <span aria-hidden className="absolute left-0 top-[0.65em] h-1 w-1 rounded-full bg-emerald-400/70" />
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span key={t} className="rounded-md bg-white/5 px-2 py-1 font-mono text-xs text-zinc-400">
              {t}
            </span>
          ))}
        </div>

        {(project.repo || project.live || project.caseStudy) && (
          <div className="mt-auto flex flex-wrap gap-4 pt-6 text-sm font-medium">
            {project.caseStudy && (
              <Link href={`/projects/${project.caseStudy}`} className="inline-flex items-center gap-1 rounded-full bg-emerald-400 px-3.5 py-1.5 text-zinc-950 hover:bg-emerald-300">
                Read case study →
              </Link>
            )}
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 py-1.5 text-zinc-200 hover:text-emerald-400">
                <GitHubIcon className="h-4 w-4" /> Code
              </a>
            )}
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 py-1.5 text-zinc-200 hover:text-emerald-400">
                {project.liveLabel ?? "Live site"} <ArrowUpRightIcon />
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter))),
    [filter]
  );

  return (
    <section id="projects" className="border-y border-white/5 bg-zinc-900/20">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
        <SectionHeading
          index="02"
          title="Projects"
          subtitle="Production work and side projects across four GitHub accounts. Most client work is in private repositories, so those cards describe what I built instead of linking to code."
        />

        <div className="mt-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-4 py-1.5 text-sm transition ${
                filter === f
                  ? "bg-white text-zinc-950"
                  : "border border-white/10 text-zinc-400 hover:border-white/25 hover:text-zinc-100"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <ProjectCard key={p.title} project={p} wide={filter === "All" && i < 2} />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-12 flex flex-wrap items-center gap-2 text-sm text-zinc-500">
          <span className="mr-1">On GitHub:</span>
          {githubAccounts.map((acc) => (
            <a
              key={acc.handle}
              href={acc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1 font-mono text-xs text-zinc-400 transition hover:border-white/25 hover:text-zinc-100"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              {acc.handle}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
