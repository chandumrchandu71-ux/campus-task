/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import AssignmentFormModal from './components/AssignmentFormModal';
import AssignmentsView from './components/AssignmentsView';
import AuthScreen from './components/AuthScreen';
import DashboardView from './components/DashboardView';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import Sidebar from './components/Sidebar';
import StatusBanner from './components/StatusBanner';
import { PORTFOLIO_NAV_SECTIONS, PORTFOLIO_PROFILE } from './data/sampleAssignments';
import type { BannerMessage, PortfolioProject, PortfolioSectionId } from './types/assignment';

export default function App() {
  const [activeSection, setActiveSection] = useState<PortfolioSectionId>('home');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [banner, setBanner] = useState<BannerMessage | null>(null);

  useEffect(() => {
    if (!banner) return;
    const timer = window.setTimeout(() => {
      setBanner(null);
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [banner]);

  useEffect(() => {
    const sectionIds = PORTFOLIO_NAV_SECTIONS.map((s) => s.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const nextId = visible[0].target.id as PortfolioSectionId;
          setActiveSection(nextId);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  function showBanner(type: BannerMessage['type'], text: string) {
    setBanner({ id: Date.now(), type, text });
  }

  function handleNavigateSection(sectionId: PortfolioSectionId) {
    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleConfirmResumePlaceholder() {
    setIsResumeModalOpen(false);
    showBanner(
      'success',
      'Downloaded resume placeholder summary (Chandu_MR_Resume_Placeholder.txt).'
    );
  }

  function handleContactSubmit(params: { name: string; email: string; message: string }) {
    showBanner(
      'success',
      `Thanks ${params.name}! Your message draft was validated (placeholder contact form).`
    );
  }

  return (
    <div className="portfolio-grid-bg min-h-screen bg-[#070b14] text-slate-200 flex flex-col">
      <Sidebar
        activeSection={activeSection}
        onNavigateSection={handleNavigateSection}
        onOpenResumeModal={() => setIsResumeModalOpen(true)}
      />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-20 px-4 py-10 sm:space-y-24 sm:px-6 sm:py-14 lg:px-8">
        <DashboardView
          onNavigateSection={handleNavigateSection}
          onOpenResumeModal={() => setIsResumeModalOpen(true)}
        />

        <AssignmentsView onSelectProject={setSelectedProject} />

        <AuthScreen
          onOpenResumeModal={() => setIsResumeModalOpen(true)}
          onContactSubmit={handleContactSubmit}
        />
      </main>

      <footer className="border-t border-slate-800/80 bg-[#050811]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="text-sm font-bold text-white">{PORTFOLIO_PROFILE.name}</p>
            <p className="mt-0.5 text-xs text-slate-400">
              {PORTFOLIO_PROFILE.role} · Built with React &amp; Tailwind CSS
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
            {PORTFOLIO_NAV_SECTIONS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigateSection(item.id);
                }}
                className="transition-colors hover:text-teal-300"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => handleNavigateSection('home')}
              aria-label="Back to top"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:border-teal-400/40 hover:text-white"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </footer>

      <StatusBanner banner={banner} onDismiss={() => setBanner(null)} />

      <AssignmentFormModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <DeleteConfirmModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
        onConfirmPlaceholder={handleConfirmResumePlaceholder}
      />
    </div>
  );
}
