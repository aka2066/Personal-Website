import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navigation from "../../../components/Navigation";
import FlowDiagram from "../../../components/FlowDiagram";
import { ArrowUpRightIcon } from "../../../components/Icons";
import { caseStudies, getCaseStudy } from "../../../data/caseStudies";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return {};
  const title = `${cs.title} · ${cs.company} | Ryan Rahrooh`;
  return { title, description: cs.tagline, openGraph: { title, description: cs.tagline } };
}

export default async function CaseStudyPage({ params }: { params: Params }) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  const idx = caseStudies.findIndex((c) => c.slug === cs.slug);
  const next = caseStudies[(idx + 1) % caseStudies.length];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-300 antialiased">
      <Navigation />

      <main className="mx-auto max-w-4xl px-6 pb-24 pt-32 md:pt-40">
        <Link href="/#projects" className="font-mono text-xs uppercase tracking-widest text-zinc-500 hover:text-zinc-200">
          ← All projects
        </Link>

        <header className="mt-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
            Case study <span className="text-zinc-600">/</span> {cs.company}
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-white md:text-5xl">{cs.title}</h1>
          <p className="mt-2 font-mono text-sm text-zinc-500">
            {cs.role} · {cs.period}
          </p>
          <p className="mt-6 text-lg leading-relaxed text-zinc-400 md:text-xl">{cs.tagline}</p>
          {cs.links && (
            <div className="mt-6 flex flex-wrap gap-4">
              {cs.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-medium text-zinc-200 hover:text-emerald-400">
                  {l.label} <ArrowUpRightIcon />
                </a>
              ))}
            </div>
          )}
        </header>

        <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 md:grid-cols-4">
          {cs.metrics.map((m) => (
            <div key={m.label} className="bg-zinc-950 p-5">
              <dt className="sr-only">{m.label}</dt>
              <dd className="font-mono text-2xl font-semibold text-white">{m.value}</dd>
              <dd className="mt-1 text-sm text-zinc-500">{m.label}</dd>
            </div>
          ))}
        </dl>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold text-white">The problem</h2>
          <div className="mt-4 space-y-4 text-[17px] leading-relaxed text-zinc-300">
            {cs.problem.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        {cs.architecture && (
          <section className="mt-16">
            <h2 className="mb-6 text-2xl font-semibold text-white">Architecture</h2>
            <FlowDiagram {...cs.architecture} />
          </section>
        )}

        <section className="mt-16">
          <h2 className="text-2xl font-semibold text-white">What I built</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {cs.built.map((b) => (
              <div key={b.heading} className="rounded-xl border border-white/10 p-5">
                <h3 className="font-semibold text-white">{b.heading}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-zinc-400">{b.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold text-white">Stack</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {cs.stack.map((t) => (
              <span key={t} className="rounded-md bg-white/5 px-2.5 py-1 font-mono text-sm text-zinc-300">
                {t}
              </span>
            ))}
          </div>
        </section>

        <div className="mt-20 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/#projects" className="text-sm text-zinc-400 hover:text-white">
            ← Back to all projects
          </Link>
          <Link href={`/projects/${next.slug}`} className="text-right">
            <span className="block font-mono text-xs uppercase tracking-widest text-zinc-500">Next case study</span>
            <span className="text-lg font-semibold text-white hover:text-emerald-400">
              {next.title} · {next.company} →
            </span>
          </Link>
        </div>
      </main>
    </div>
  );
}
