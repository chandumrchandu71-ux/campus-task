import {
  ArrowUpRight,
  Code,
  Database,
  FolderGit2,
  GitBranch,
  Globe,
  Terminal,
  Wrench,
} from 'lucide-react';
import { useState } from 'react';
import { PORTFOLIO_PROJECTS, PORTFOLIO_SKILLS } from '../data/sampleAssignments';
import type { PortfolioProject, SkillCategory } from '../types/assignment';

interface AssignmentsViewProps {
  onSelectProject: (project: PortfolioProject) => void;
}

const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Languages',
  'Frontend',
  'Backend & Data',
  'Tools',
];

function getCategoryIcon(category: Exclude<SkillCategory, 'All'>) {
  switch (category) {
    case 'Languages':
      return Terminal;
    case 'Frontend':
      return Globe;
    case 'Backend & Data':
      return Database;
    case 'Tools':
      return GitBranch;
  }
}

export default function AssignmentsView({ onSelectProject }: AssignmentsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');

  const visibleSkills =
    selectedCategory === 'All'
      ? PORTFOLIO_SKILLS
      : PORTFOLIO_SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <div className="space-y-20 sm:space-y-24">
      {/* SKILLS SECTION */}
      <section id="skills" aria-labelledby="skills-heading" className="scroll-mt-24">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-2">
            <span className="inline-flex w-fit items-center gap-1.5 font-mono-num text-xs font-semibold uppercase tracking-wider text-teal-400">
              <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
              03 · Skills
            </span>
            <h2
              id="skills-heading"
              className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
            >
              Technical Skills & Stack
            </h2>
            <p className="max-w-2xl text-sm text-slate-400">
              Core languages, frontend technologies, databases, and version-control tools I work
              with.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap gap-1.5 rounded-xl border border-slate-800 bg-slate-900/80 p-1"
          >
            {SKILL_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    isSelected
                      ? 'bg-teal-500 text-slate-950'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {visibleSkills.map((skill) => {
            const Icon = getCategoryIcon(skill.category);
            return (
              <article
                key={skill.name}
                className="dark-card dark-card-interactive flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-teal-400/25 bg-teal-500/10 text-teal-300">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="rounded-full border border-slate-700/80 bg-slate-900 px-2.5 py-0.5 text-[10px] font-semibold text-slate-300">
                      {skill.category}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold text-white">{skill.name}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{skill.summary}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-24">
        <div className="mb-8 flex flex-col gap-2">
          <span className="inline-flex w-fit items-center gap-1.5 font-mono-num text-xs font-semibold uppercase tracking-wider text-teal-400">
            <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
            04 · Projects
          </span>
          <h2
            id="projects-heading"
            className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Featured Projects
          </h2>
          <p className="max-w-2xl text-sm text-slate-400">
            Practical applications built to solve academic, campus management, and scheduling
            workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="dark-card dark-card-interactive flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky-300">
                    <Code className="h-3 w-3" aria-hidden="true" />
                    {project.category}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold text-white">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.summary}</p>

                <ul className="mt-4 space-y-2 border-t border-slate-800/80 pt-4">
                  {project.highlights.slice(0, 2).map((point) => (
                    <li key={point} className="flex items-start gap-2 text-xs text-slate-400">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-800 bg-slate-900/90 px-2.5 py-1 font-mono-num text-[11px] font-medium text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-teal-400/30 bg-teal-500/10 px-4 py-2.5 text-xs font-semibold text-teal-300 transition-colors hover:border-teal-400/60 hover:bg-teal-500/20"
                >
                  <span>Project Details</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
          {/* Void Club Connect AI */}
          <article className="dark-card dark-card-interactive flex flex-col justify-between rounded-2xl p-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-sky-300">
                <Globe className="h-3 w-3" aria-hidden="true" />
                Club Discovery Platform
              </span>
              <h3 className="mt-4 text-xl font-bold text-white">Void Club Connect AI</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                A web platform that helps REVA University students discover student clubs and
                find the ones that suit them.
              </p>
            </div>
            <div className="mt-6 space-y-4">
              <div className="flex flex-wrap gap-1.5">
                <span className="rounded-lg border border-slate-800 bg-slate-900/90 px-2.5 py-1 font-mono-num text-[11px] font-medium text-slate-300">
                  Web App
                </span>
                <span className="rounded-lg border border-slate-800 bg-slate-900/90 px-2.5 py-1 font-mono-num text-[11px] font-medium text-slate-300">
                  Vercel
                </span>
              </div>
              <a
                href="https://void-club-connect-ai.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-teal-400"
              >
                <span>Visit Website</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
