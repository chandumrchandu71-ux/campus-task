import { AlertTriangle } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { Assignment } from '../types/assignment';

interface DeleteConfirmModalProps {
  assignment: Assignment | null;
  onCancel: () => void;
  onConfirm: (id: string) => void;
}

export default function DeleteConfirmModal({
  assignment,
  onCancel,
  onConfirm,
}: DeleteConfirmModalProps) {
  const onCancelRef = useRef(onCancel);
  onCancelRef.current = onCancel;

  useEffect(() => {
    if (!assignment) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onCancelRef.current();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [assignment]);

  if (!assignment) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
      onClick={onCancel}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-[1px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
      >
        <div className="flex items-start gap-3.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 id="delete-modal-title" className="text-base font-bold text-slate-900">
              Delete assignment?
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Are you sure you want to delete{' '}
              <span className="font-semibold text-slate-900">"{assignment.title}"</span>? This
              action cannot be undone.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f294a]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirm(assignment.id)}
            className="rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
          >
            Delete Assignment
          </button>
        </div>
      </div>
    </div>
  );
}
