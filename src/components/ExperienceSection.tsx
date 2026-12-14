"use client";

import React, { useState } from "react";
import { experience, type Job } from "../data/experience";
import SectionHeading from "./SectionHeading";

const VISIBLE = 3;

function JobItem({ job, first }: { job: Job; first: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const bullets = expanded ? job.bullets : job.bullets.slice(0, VISIBLE);
  const hidden = job.bullets.length - VISIBLE;

  return (
    <li className="relative grid gap-4 pb-14 pl-8 md:grid-cols-[200px_1fr] md:gap-10 md:pl-0 last:pb-0">
      {/* Timeline dot + line */}
      <span
        aria-hidden
        className={`absolute left-0 top-2 h-2.5 w-2.5 -translate-x-[4.5px] rounded-full ring-4 ring-zinc-950 md:left-[200px] md:translate-x-[35px] ${
          first ? "bg-emerald-400" : "bg-zinc-600"
        }`}
      />

      <div className="font-mono text-xs uppercase tracking-wider text-zinc-500 md:pt-1 md:text-right">
        <div className={first ? "text-emerald-400" : undefined}>
          {job.start} — {job.end}
        </div>
        <div className="mt-1 normal-case tracking-normal">{job.location}</div>
      </div>

      <div className="md:pl-10">
        <h3 className="text-xl font-semibold text-white">
          {job.company}
          <span className="font-normal text-zinc-500"> · {job.role}</span>
        </h3>
        {job.summary && <p className="mt-1 text-zinc-400">{job.summary}</p>}

        <ul className="mt-4 space-y-2.5">
          {bullets.map((b) => (
            <li key={b} className="relative pl-5 text-[15px] leading-relaxed text-zinc-300">
              <span aria-hidden className="absolute left-0 top-[0.7em] h-px w-2.5 bg-zinc-600" />
              {b}
            </li>
          ))}
        </ul>

        {hidden > 0 && (
          <button
            onClick={() => setExpanded((e) => !e)}
            className="mt-3 text-sm font-medium text-emerald-400 hover:text-emerald-300"
          >
            {expanded ? "Show less" : `Show ${hidden} more`}
          </button>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {job.stack.map((t) => (
            <span key={t} className="rounded-md bg-white/5 px-2 py-1 font-mono text-xs text-zinc-400">
              {t}
            </span>
          ))}
        </div>
      </div>
    </li>
  );
}

export default function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <SectionHeading index="01" title="Experience" subtitle="Five years shipping production software, from defense contracts to AI startups." />
      <ol className="relative mt-14 border-l border-white/10 md:border-l-0">
        {/* Desktop timeline line */}
        <span aria-hidden className="absolute bottom-0 left-[240px] top-2 hidden w-px bg-white/10 md:block" />
        {experience.map((job, i) => (
          <JobItem key={job.company + job.start} job={job} first={i === 0} />
        ))}
      </ol>
    </section>
  );
}
