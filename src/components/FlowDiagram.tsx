import React from "react";
import type { FlowStage } from "../data/caseStudies";

// Left-to-right architecture diagram on desktop, top-to-bottom on mobile.
export default function FlowDiagram({ stages, caption, footnote }: { stages: FlowStage[]; caption: string; footnote?: string }) {
  return (
    <figure className="rounded-2xl border border-white/10 bg-zinc-900/40 p-6 md:p-8">
      <figcaption className="mb-6 font-mono text-xs uppercase tracking-widest text-zinc-500">{caption}</figcaption>
      <div className="flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
        {stages.map((stage, i) => (
          <React.Fragment key={stage.label}>
            <div className="flex-1 rounded-xl border border-white/10 bg-zinc-950 p-4">
              <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">{stage.label}</p>
              <ul className="mt-3 space-y-2">
                {stage.items.map((item) => (
                  <li key={item} className="rounded-md border border-white/5 bg-white/[0.03] px-2.5 py-1.5 text-sm text-zinc-200">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            {i < stages.length - 1 && (
              <div aria-hidden className="flex items-center justify-center text-zinc-600">
                <svg className="h-5 w-5 rotate-90 lg:rotate-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-6-6l6 6-6 6" />
                </svg>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
      {footnote && <p className="mt-5 text-sm text-zinc-500">{footnote}</p>}
    </figure>
  );
}
