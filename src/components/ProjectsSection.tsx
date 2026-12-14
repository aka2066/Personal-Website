"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { projects, githubAccounts, type Category, type Project } from "../data/projects";

const FILTERS: ("All" | Category)[] = ["All", "AI", "Full-Stack", "Cloud & Data", "Mobile", "Research"];

const accentStyles: Record<Project["accent"], { bg: string; icon: string; bar: string }> = {
  blue: { bg: "from-blue-500/20 to-blue-700/30", icon: "text-blue-500", bar: "bg-blue-600" },
  emerald: { bg: "from-emerald-500/20 to-emerald-700/30", icon: "text-emerald-500", bar: "bg-emerald-600" },
  violet: { bg: "from-violet-500/20 to-violet-700/30", icon: "text-violet-500", bar: "bg-violet-600" },
  amber: { bg: "from-amber-400/20 to-orange-600/30", icon: "text-amber-500", bar: "bg-amber-500" },
  rose: { bg: "from-rose-500/20 to-rose-700/30", icon: "text-rose-500", bar: "bg-rose-600" },
  cyan: { bg: "from-cyan-500/20 to-cyan-700/30", icon: "text-cyan-500", bar: "bg-cyan-600" },
  slate: { bg: "from-slate-400/20 to-slate-700/30", icon: "text-slate-500", bar: "bg-slate-600" },
};

function GitHubIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function CodeIcon({ className }: { className: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const a = accentStyles[project.accent];
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col bg-white dark:bg-gray-900 overflow-hidden rounded-xl shadow-lg ring-1 ring-black/5 dark:ring-white/10"
    >
      {/* Header: screenshot if we have one, otherwise an accent panel */}
      <div className={`relative h-48 bg-gradient-to-br ${a.bg} overflow-hidden`}>
        {project.image ? (
          <Image
            src={project.image}
            alt={project.imageAlt ?? `${project.title} screenshot`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="object-cover object-top"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <CodeIcon className={`h-12 w-12 mb-3 ${a.icon}`} />
            <span className="text-lg font-semibold text-gray-800 dark:text-gray-100">{project.title}</span>
            {project.org && <span className="text-sm text-gray-600 dark:text-gray-300">{project.org}</span>}
          </div>
        )}
        <div className="absolute top-3 left-3 flex gap-2">
          {project.featured && (
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-yellow-400 text-gray-900 shadow">Featured</span>
          )}
          {project.isPrivate && (
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-900/80 text-white shadow flex items-center gap-1">
              <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
              </svg>
              Private codebase
            </span>
          )}
        </div>
      </div>
      <div className={`h-1 ${a.bar}`} />

      <div className="flex flex-col flex-1 p-6">
        <div className="mb-3">
          <h3 className="text-xl font-bold leading-tight">{project.title}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {[project.org, project.period].filter(Boolean).join(" · ")}
          </p>
        </div>

        <p className="text-gray-700 dark:text-gray-300 mb-4">{project.summary}</p>

        <ul className="list-disc pl-5 space-y-1.5 mb-4 text-sm text-gray-700 dark:text-gray-300">
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 mb-5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2.5 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 rounded-full text-xs font-medium"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          {project.stat && (
            <span className="text-gray-500 dark:text-gray-400 font-medium">{project.stat}</span>
          )}
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-blue-600 hover:text-blue-800 dark:text-blue-400 font-medium">
              <GitHubIcon /> Code
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-blue-600 hover:text-blue-800 dark:text-blue-400 font-medium">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              {project.liveLabel ?? "Live site"}
            </a>
          )}
        </div>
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
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-4 text-center">Projects</h2>
        <p className="max-w-2xl mx-auto text-center text-gray-600 dark:text-gray-300 mb-8">
          Production work and side projects across my four GitHub accounts: over 2,000 commits since 2025.
          Most client work lives in private repositories, so those cards describe what I built instead of linking to code.
        </p>

        <div className="flex flex-wrap justify-center gap-2 mb-10" role="tablist" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                filter === f
                  ? "bg-blue-600 text-white shadow"
                  : "bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-gray-700 ring-1 ring-black/10 dark:ring-white/10"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3 text-sm text-gray-600 dark:text-gray-300">
          <span>Find me on GitHub:</span>
          {githubAccounts.map((acc) => (
            <a
              key={acc.handle}
              href={acc.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-gray-900 ring-1 ring-black/10 dark:ring-white/10 hover:text-blue-600"
            >
              <GitHubIcon className="h-4 w-4" />
              {acc.handle}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
