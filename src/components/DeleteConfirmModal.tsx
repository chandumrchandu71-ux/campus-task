import { Download, FileText, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import {
  PORTFOLIO_PROFILE,
  PORTFOLIO_PROJECTS,
  PORTFOLIO_SKILLS,
} from '../data/sampleAssignments';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmPlaceholder: () => void;
}

export default function DeleteConfirmModal({
  isOpen,
  onClose,
  onConfirmPlaceholder,
}: DeleteConfirmModalProps) {
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onCloseRef.current();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  function handleDownloadSummary() {
    const content = [
      `${PORTFOLIO_PROFILE.name} — ${PORTFOLIO_PROFILE.role}`,
      '',
      'NOTE: This file is a resume download placeholder.',
      'Replace with your formatted PDF resume when ready.',
      '',
      'SKILLS:',
      PORTFOLIO_SKILLS.map((s) => `- ${s.name} (${s.category})`).join('\n'),
      '',
      'PROJECTS:',
      PORTFOLIO_PROJECTS.map((p) => `- ${p.title}: ${p.summary}`).join('\n'),
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Chandu_MR_Resume_Placeholder.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    onConfirmPlaceholder();
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="dark-card w-full max-w-md rounded-2xl p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal-400/30 bg-teal-500/10 text-teal-300">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 id="resume-modal-title" className="text-base font-bold text-white">
                Resume Download Placeholder
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                {PORTFOLIO_PROFILE.placeholders.resumeFile}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume dialog"
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-300">
          This is a placeholder for your official resume PDF. You can download a plain-text
          placeholder summary now or link your final PDF file inside{' '}
          <span className="font-mono-num text-teal-300">public/</span> when ready.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handleDownloadSummary}
            className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-teal-400"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Placeholder</span>
          </button>
        </div>
      </div>
    </div>
  );
}
