import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function ProjectModal({ project, onClose, onNavigate }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onNavigate('prev');
      } else if (event.key === 'ArrowRight') {
        onNavigate('next');
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-zinc-950/70 dark:bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0E0E10] text-zinc-900 dark:text-zinc-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-[#0E0E10]/95 backdrop-blur-sm">
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 font-mono-tech min-w-0">
            <span className="shrink-0">{project.index}</span>
            <span aria-hidden="true">/</span>
            <span className="truncate">{project.projectType}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('prev')}
              aria-label="Previous project"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('next')}
              aria-label="Next project"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-8">
          <div className="space-y-3">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {project.domain}
            </p>
            <h2
              id="project-modal-title"
              className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 text-balance"
            >
              {project.title}
            </h2>
            <p className="font-serif-editorial italic text-base sm:text-lg text-zinc-600 dark:text-zinc-300">
              {project.subtitle}
            </p>
          </div>

          <ProjectArtwork kind={project.artwork} variant="modal" />

          {/* Overview */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Project Overview
            </h3>
            <p className="text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300 max-w-[70ch]">
              {project.overview}
            </p>
          </div>

          {/* Objective & Contribution (when provided, e.g., Nirvachan Secure) */}
          {(project.objective || project.contribution) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-zinc-200 dark:border-zinc-800">
              {project.objective && (
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    Project Objective
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {project.objective}
                  </p>
                </div>
              )}
              {project.contribution && (
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    My Contribution
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                    {project.contribution}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Key Features */}
          <div className="space-y-4 pt-6 border-t border-zinc-200 dark:border-zinc-800">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Key Features & Capabilities
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
              {project.features.map((feature, idx) => (
                <li
                  key={feature}
                  className="flex items-start gap-3 text-sm text-zinc-700 dark:text-zinc-300"
                >
                  <span className="font-mono-tech text-xs text-blue-600 dark:text-blue-400 pt-0.5 shrink-0">
                    {String(idx + 1).padStart(2, '0')}.
                  </span>
                  <span className="leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technology Stack */}
          <div className="space-y-4 pt-6 border-t border-zinc-200 dark:border-zinc-800">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Technology Stack
            </h3>

            {project.stackBreakdown ? (
              <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800">
                {project.stackBreakdown.map((entry) => (
                  <div
                    key={entry.layer}
                    className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 py-3 text-sm"
                  >
                    <span className="sm:col-span-3 font-medium text-zinc-900 dark:text-zinc-100">
                      {entry.layer}
                    </span>
                    <span className="sm:col-span-9 text-zinc-600 dark:text-zinc-300">
                      {entry.tools}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-zinc-600 dark:text-zinc-300">
                {project.technologies.join(' · ')}
              </p>
            )}
          </div>

          {/* Status Disclaimer */}
          {project.statusNote && (
            <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              <span className="font-semibold text-zinc-900 dark:text-zinc-200">
                Project Status:{' '}
              </span>
              {project.statusNote}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
