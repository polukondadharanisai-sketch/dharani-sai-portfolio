import { useEffect } from 'react';
import { Download, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/75 dark:bg-black/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex flex-col w-full max-w-4xl h-[88vh] rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0E0E10] text-zinc-900 dark:text-zinc-100 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
          <div className="min-w-0">
            <h2
              id="resume-modal-title"
              className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 truncate"
            >
              {PROFILE.name} — Curriculum Vitae
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
              PDF Document · Updated 2026
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={PROFILE.resumePath}
              download="Polukonda_Dharani_Sai_Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-zinc-100 dark:bg-zinc-950 p-2 sm:p-4">
          <iframe
            src={PROFILE.resumePath}
            title="Polukonda Dharani Sai Resume PDF"
            className="w-full h-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white"
          />
        </div>
      </div>
    </div>
  );
}
