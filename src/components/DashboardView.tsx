import {
  ArrowRight,
  BookOpen,
  Code2,
  Cpu,
  Database,
  Download,
  GraduationCap,
  Layers,
  Sparkles,
  User,
} from 'lucide-react';
import {
  EDUCATION_ENTRIES,
  PORTFOLIO_PROFILE,
  PORTFOLIO_PROJECTS,
  PORTFOLIO_SKILLS,
} from '../data/sampleAssignments';
import type { PortfolioSectionId } from '../types/assignment';

interface DashboardViewProps {
  onNavigateSection: (section: PortfolioSectionId) => void;
  onOpenResumeModal: () => void;
}

export default function DashboardView({
  onNavigateSection,
  onOpenResumeModal,
}: DashboardViewProps) {
  return (
    <div className="space-y-20 sm:space-y-24">
      {/* HOME / HERO SECTION */}
      <section
        id="home"
        aria-labelledby="hero-heading"
        className="scroll-mt-24 pt-4 sm:pt-8 lg:pt-12"
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Hero Copy */}
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-500/10 px-3.5 py-1.5 text-xs font-semibold text-teal-300">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{PORTFOLIO_PROFILE.role} · Portfolio</span>
            </div>

            <div className="space-y-3">
              <p className="font-mono-num text-sm font-medium text-sky-400">
                Hello, I am
              </p>
              <h1
                id="hero-heading"
                className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.08] [text-wrap:balance]"
              >
                {PORTFOLIO_PROFILE.name}
              </h1>
              <p className="text-lg font-medium text-slate-300 sm:text-xl [text-wrap:balance]">
                {PORTFOLIO_PROFILE.headline}
              </p>
            </div>

            <p className="max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
              {PORTFOLIO_PROFILE.intro}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('projects');
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-sm transition-colors hover:bg-teal-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResumeModal}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-teal-400/50 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
              >
                <Download className="h-4 w-4 text-teal-300" aria-hidden="true" />
                <span>Download Resume</span>
              </button>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateSection('contact');
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-transparent px-4 py-3 text-sm font-semibold text-slate-300 transition-colors hover:text-teal-300"
              >
                <span>Contact Me</span>
              </a>
            </div>
          </div>

          {/* Right Engineering Student Profile Card */}
          <div className="lg:col-span-5">
            <div className="dark-card relative overflow-hidden rounded-2xl p-6 sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-teal-500/10 blur-2xl"
              />

              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-teal-400/30 bg-teal-500/15 font-mono-num text-sm font-bold text-teal-300">
                    CM
                  </span>
                  <div>
                    <h2 className="text-base font-bold text-white">{PORTFOLIO_PROFILE.name}</h2>
                    <p className="text-xs text-slate-400">{PORTFOLIO_PROFILE.role}</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  Active Learner
                </span>
              </div>

              <div className="mt-5 space-y-4">
                <div className="rounded-xl border border-slate-800/90 bg-slate-950/60 p-4 font-mono-num text-xs leading-relaxed text-slate-300">
                  <p className="text-slate-500">// Engineering Profile</p>
                  <p className="mt-1">
                    <span className="text-sky-400">const</span>{' '}
                    <span className="text-teal-300">student</span> = {'{'}
                  </p>
                  <p className="pl-4">
                    name: <span className="text-amber-300">"{PORTFOLIO_PROFILE.name}"</span>,
                  </p>
                  <p className="pl-4">
                    profile: <span className="text-amber-300">"{PORTFOLIO_PROFILE.role}"</span>,
                  </p>
                  <p className="pl-4">
                    stack: [<span className="text-amber-300">"C"</span>,{' '}
                    <span className="text-amber-300">"Python"</span>,{' '}
                    <span className="text-amber-300">"React"</span>,{' '}
                    <span className="text-amber-300">"SQL"</span>,{' '}
                    <span className="text-amber-300">"Supabase"</span>],
                  </p>
                  <p>{'}'};</p>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-slate-800/90 bg-slate-900/70 p-3 text-center">
                    <p className="font-mono-num text-xl font-bold text-white">
                      {PORTFOLIO_SKILLS.length}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">Core Skills</p>
                  </div>
                  <div className="rounded-xl border border-slate-800/90 bg-slate-900/70 p-3 text-center">
                    <p className="font-mono-num text-xl font-bold text-teal-300">
                      {PORTFOLIO_PROJECTS.length}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">Key Projects</p>
                  </div>
                  <div className="rounded-xl border border-slate-800/90 bg-slate-900/70 p-3 text-center">
                    <p className="font-mono-num text-xl font-bold text-sky-300">B.E.</p>
                    <p className="mt-0.5 text-[11px] text-slate-400">Engineering</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" aria-labelledby="about-heading" className="scroll-mt-24">
        <div className="mb-8 flex flex-col gap-2">
          <span className="inline-flex w-fit items-center gap-1.5 font-mono-num text-xs font-semibold uppercase tracking-wider text-teal-400">
            <User className="h-3.5 w-3.5" aria-hidden="true" />
            01 · About
          </span>
          <h2 id="about-heading" className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Engineering Mindset & Background
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="dark-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <h3 className="text-lg font-bold text-white">
              {PORTFOLIO_PROFILE.name} — {PORTFOLIO_PROFILE.role}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {PORTFOLIO_PROFILE.aboutSummary}
            </p>
            <p className="mt-4 rounded-xl border border-teal-400/20 bg-teal-500/5 px-4 py-3 text-sm text-teal-200">
              {PORTFOLIO_PROFILE.focusStatement}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:col-span-5">
            <div className="dark-card rounded-2xl p-5">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-500/15 text-teal-300">
                  <Cpu className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-white">Core Programming</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    Building problem-solving foundations with C, Python, and modern JavaScript.
                  </p>
                </div>
              </div>
            </div>

            <div className="dark-card rounded-2xl p-5">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-300">
                  <Code2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-white">Frontend Craft</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    Creating responsive, accessible user interfaces using HTML, CSS, and React.
                  </p>
                </div>
              </div>
            </div>

            <div className="dark-card rounded-2xl p-5">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300">
                  <Database className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-white">Databases & Version Control</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    Structuring relational data with SQL and Supabase, managed cleanly via Git and
                    GitHub.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section id="education" aria-labelledby="education-heading" className="scroll-mt-24">
        <div className="mb-8 flex flex-col gap-2">
          <span className="inline-flex w-fit items-center gap-1.5 font-mono-num text-xs font-semibold uppercase tracking-wider text-teal-400">
            <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
            02 · Education
          </span>
          <h2
            id="education-heading"
            className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Academic Background
          </h2>
        </div>

        <div className="space-y-4">
          {EDUCATION_ENTRIES.map((edu) => (
            <article key={edu.id} className="dark-card rounded-2xl p-6 sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-teal-400/25 bg-teal-500/10 text-teal-300">
                    <BookOpen className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="inline-flex items-center rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky-300">
                      {edu.statusLabel}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-white sm:text-xl">{edu.program}</h3>
                    <p className="mt-1 text-sm font-medium text-slate-300">
                      {edu.institutionPlaceholder}
                    </p>
                  </div>
                </div>

                <span className="inline-flex w-fit items-center rounded-lg border border-slate-700/80 bg-slate-900/90 px-3 py-1.5 font-mono-num text-xs text-slate-300">
                  {edu.timeframePlaceholder}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-400">{edu.description}</p>

              <div className="mt-5 border-t border-slate-800/80 pt-4">
                <p className="mb-3 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <Layers className="h-3.5 w-3.5 text-teal-400" aria-hidden="true" />
                  Key Focus Areas
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {edu.focusAreas.map((area) => (
                    <div
                      key={area}
                      className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-3.5 py-2.5 text-xs font-medium text-slate-200"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400" aria-hidden="true" />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
