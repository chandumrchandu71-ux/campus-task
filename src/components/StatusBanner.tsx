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
      className={`mb-5 flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm shadow-xs transition-opacity duration-150 ${
        isSuccess
          ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
          : 'border-red-200 bg-red-50 text-red-900'
      }`}
    >
      <div className="flex items-center gap-2.5">
        {isSuccess ? (
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
        ) : (
          <AlertCircle className="h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
        )}
        <span className="font-medium">{banner.text}</span>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss message"
        className="rounded p-1 text-slate-500 hover:bg-white/60 hover:text-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
