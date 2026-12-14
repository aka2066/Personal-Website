import Navigation from "../components/Navigation";
import HeroSection from "../components/HeroSection";
import ExperienceSection from "../components/ExperienceSection";
import ProjectsSection from "../components/ProjectsSection";
import SectionHeading from "../components/SectionHeading";
import { GitHubIcon, LinkedInIcon, MailIcon } from "../components/Icons";
import { skills } from "../data/experience";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-300 antialiased">
      <Navigation />

      <main>
        <HeroSection />
        <ExperienceSection />
        <ProjectsSection />

        {/* Skills + Education */}
        <section id="skills" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <SectionHeading index="03" title="Skills" subtitle="The tools I reach for most, grouped by where they sit in the stack." />

          <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((g) => (
              <div key={g.group} className="bg-zinc-950 p-6">
                <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-500">{g.group}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li key={s} className="rounded-md border border-white/10 px-2.5 py-1 text-sm text-zinc-200">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="bg-zinc-950 p-6">
              <h3 className="font-mono text-xs uppercase tracking-widest text-zinc-500">Education</h3>
              <p className="mt-4 font-medium text-white">B.S. Computer Engineering</p>
              <p className="text-sm text-zinc-400">University of Central Florida</p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-white/5">
          <div className="relative mx-auto max-w-6xl overflow-hidden px-6 py-24 md:py-32">
            <div aria-hidden className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[700px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[100px]" />
            <div className="relative max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
                04 <span className="text-zinc-600">/</span> Contact
              </p>
              <h2 className="mt-3 text-4xl font-semibold tracking-tight text-white md:text-5xl">
                Let&apos;s build something.
              </h2>
              <p className="mt-4 text-lg text-zinc-400">
                I&apos;m open to software engineering roles in AI, full-stack and data. The fastest way to reach me is email.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a
                  href="mailto:ryan.rahrooh@outlook.com"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-3 text-sm font-medium text-zinc-950 transition hover:bg-emerald-300"
                >
                  <MailIcon className="h-4 w-4" /> ryan.rahrooh@outlook.com
                </a>
                <a
                  href="https://www.linkedin.com/in/ryan-rahrooh/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-zinc-100 transition hover:border-white/30 hover:bg-white/5"
                >
                  <LinkedInIcon className="h-4 w-4" /> LinkedIn
                </a>
                <a
                  href="https://github.com/aka2066"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-zinc-100 transition hover:border-white/30 hover:bg-white/5"
                >
                  <GitHubIcon className="h-4 w-4" /> GitHub
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Ryan Rahrooh</p>
          <p className="font-mono text-xs">Orlando, FL · Built with Next.js &amp; Tailwind</p>
        </div>
      </footer>
    </div>
  );
}
