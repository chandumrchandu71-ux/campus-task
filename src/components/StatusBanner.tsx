import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import type { BannerMessage } from '../types/assignment';

interface StatusBannerProps {
  banner: BannerMessage | null;
  onDismiss: () => void;
}

export default function StatusBanner({ banner, onDismiss }: StatusBannerProps) {
  if (!banner) return null;

  const isSuccess = banner.type === 'success';

  return (
    <div
      role={isSuccess ? 'status' : 'alert'}
      aria-live="polite"
      className={`fixed bottom-5 right-5 z-50 flex max-w-md items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm shadow-2xl backdrop-blur-md transition-opacity duration-150 ${
        isSuccess
          ? 'border-teal-400/35 bg-slate-900/95 text-teal-200'
          : 'border-rose-400/35 bg-slate-900/95 text-rose-200'
      }`}
    >
      <div className="flex items-center gap-2.5">
        {isSuccess ? (
          <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-400" aria-hidden="true" />
        ) : (
          <AlertCircle className="h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
        )}
        <span className="font-medium">{banner.text}</span>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss message"
        className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
