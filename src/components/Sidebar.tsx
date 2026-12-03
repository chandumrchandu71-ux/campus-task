import { ArrowUpRight, Download, Menu, Terminal, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PORTFOLIO_NAV_SECTIONS, PORTFOLIO_PROFILE } from '../data/sampleAssignments';
import type { PortfolioSectionId } from '../types/assignment';

interface SidebarProps {
  activeSection: PortfolioSectionId;
  onNavigateSection: (section: PortfolioSectionId) => void;
  onOpenResumeModal: () => void;
}

export default function Sidebar({
  activeSection,
  onNavigateSection,
  onOpenResumeModal,
}: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  function handleSelectSection(sectionId: PortfolioSectionId) {
    setMobileOpen(false);
    onNavigateSection(sectionId);
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#070b14]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleSelectSection('home');
            }}
            className="group flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 rounded-lg"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-teal-400/30 bg-teal-500/10 text-teal-300 shadow-xs transition-colors group-hover:border-teal-400/60 group-hover:bg-teal-500/20">
              <Terminal className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="leading-tight">
              <span className="block text-sm font-bold tracking-tight text-slate-100 sm:text-base">
                {PORTFOLIO_PROFILE.name}
              </span>
              <span className="block text-[11px] font-medium text-slate-400">
                {PORTFOLIO_PROFILE.role}
              </span>
            </div>
          </a>

          {/* Desktop Navigation (>= lg) */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {PORTFOLIO_NAV_SECTIONS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectSection(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'bg-teal-500/15 text-teal-300 ring-1 ring-teal-400/30'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenResumeModal}
              className="hidden items-center gap-1.5 rounded-xl border border-teal-400/35 bg-teal-500/10 px-3.5 py-2 text-xs font-semibold text-teal-300 transition-colors hover:border-teal-400/60 hover:bg-teal-500/20 sm:inline-flex whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </button>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleSelectSection('contact');
              }}
              className="hidden items-center gap-1 rounded-xl bg-teal-500 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-teal-400 md:inline-flex whitespace-nowrap"
            >
              <span>Connect</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            {/* Mobile/Tablet Menu Toggle (< lg) */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/90 text-slate-200 transition-colors hover:border-teal-400/50 hover:text-white lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer (< lg) */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-950/75 backdrop-blur-xs lg:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <nav
            aria-label="Mobile navigation"
            className="mt-16 border-b border-slate-800 bg-[#0b1220] px-4 py-5 shadow-2xl sm:px-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {PORTFOLIO_NAV_SECTIONS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSelectSection(item.id);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-teal-500/15 text-teal-300 ring-1 ring-teal-400/30'
                        : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-400" aria-hidden="true" />
                    )}
                  </a>
                );
              })}
            </div>

            <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-800 pt-4 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResumeModal();
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-teal-400/35 bg-teal-500/10 px-4 py-2.5 text-sm font-semibold text-teal-300 transition-colors hover:bg-teal-500/20"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </button>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectSection('contact');
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-teal-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-teal-400"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
