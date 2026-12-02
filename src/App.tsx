import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  LayoutGrid,
  List,
  Mail,
  Moon,
  Phone,
  Sun,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  KEY_METRICS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type CertificationItem,
  type ProjectFilter,
  type ProjectItem,
} from './data/portfolioData';
import { ProjectArtwork } from './components/ProjectArtwork';
import { ProjectModal } from './components/ProjectModal';
import { ResumeModal } from './components/ResumeModal';

type ThemeMode = 'light' | 'dark';
type ViewMode = 'grid' | 'list';
type CertFilter = 'All' | CertificationItem['domain'];

const PROJECT_FILTERS: ProjectFilter[] = ['All', 'AI & Data', 'Cybersecurity', 'Full-Stack & IoT'];
const CERT_FILTERS: CertFilter[] = ['All', 'Productivity', 'Data & AI', 'Cloud & Security', 'Web & Systems'];

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    }
    return 'light';
  });

  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('All');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [certFilter, setCertFilter] = useState<CertFilter>('All');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.filterCategories.includes(projectFilter));
  }, [projectFilter]);

  const filteredCertifications = useMemo(() => {
    if (certFilter === 'All') return CERTIFICATIONS;
    return CERTIFICATIONS.filter((c) => c.domain === certFilter);
  }, [certFilter]);

  const selectedProject: ProjectItem | null = useMemo(() => {
    if (!selectedProjectId) return null;
    return PROJECTS.find((p) => p.id === selectedProjectId) ?? null;
  }, [selectedProjectId]);

  const handleNavigateModal = (direction: 'prev' | 'next') => {
    if (!selectedProject) return;
    const pool = filteredProjects.length > 0 ? filteredProjects : PROJECTS;
    const currentIndex = pool.findIndex((p) => p.id === selectedProject.id);
    if (currentIndex === -1) {
      setSelectedProjectId(pool[0]?.id ?? null);
      return;
    }
    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % pool.length
        : (currentIndex - 1 + pool.length) % pool.length;
    setSelectedProjectId(pool[nextIndex].id);
  };

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === field ? null : prev));
      }, 2000);
    } catch {
      // Fallback: focus selection unavailable in restricted iframe
    }
  };

  const nirvachanProject = PROJECTS[0];

  return (
    <div className="min-h-screen bg-[#FAFAFA] dark:bg-[#050505] text-zinc-900 dark:text-zinc-100 transition-colors duration-200">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-zinc-200 dark:border-zinc-800/80 bg-[#FAFAFA]/90 dark:bg-[#050505]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#top"
            className="text-base sm:text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
          >
            {PROFILE.shortName}
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600 dark:text-zinc-400"
          >
            <a
              href="#projects"
              className="hover:text-zinc-900 dark:hover:text-zinc-50 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Projects
            </a>
            <a
              href="#skills"
              className="hover:text-zinc-900 dark:hover:text-zinc-50 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Skills
            </a>
            <a
              href="#credentials"
              className="hover:text-zinc-900 dark:hover:text-zinc-50 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Certifications
            </a>
            <a
              href="#contact"
              className="hover:text-zinc-900 dark:hover:text-zinc-50 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="px-4 py-2 text-xs font-medium text-white bg-zinc-900 dark:bg-zinc-100 dark:text-zinc-950 hover:bg-blue-600 dark:hover:bg-blue-500 dark:hover:text-white rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              Resume
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="max-w-6xl mx-auto px-4 sm:px-8">
        {/* Hero Split Section */}
        <section className="pt-10 pb-12 sm:pt-14 sm:pb-16">
          {/* Hero Utility Toolbar: Location + Light/Dark Theme Switch */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-zinc-200 dark:border-zinc-800/80 mb-10">
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
              {PROFILE.location} <span aria-hidden="true">·</span> {PROFILE.graduation}
            </p>

            {/* Accessible Segmented Theme Switch */}
            <div
              role="group"
              aria-label="Color theme"
              className="inline-flex items-center gap-1 p-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900"
            >
              <button
                type="button"
                onClick={() => setTheme('light')}
                aria-pressed={theme === 'light'}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  theme === 'light'
                    ? 'bg-white text-zinc-900 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>Light</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme('dark')}
                aria-pressed={theme === 'dark'}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                  theme === 'dark'
                    ? 'bg-zinc-800 text-zinc-50 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span>Dark</span>
              </button>
            </div>
          </div>

          {/* 2-Column Split Hero */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                  {PROFILE.roleLine}
                </p>
                <h1 className="text-[clamp(2.25rem,4.2vw,3.6rem)] font-bold tracking-tight leading-[1.08] text-zinc-900 dark:text-zinc-50 text-balance">
                  {PROFILE.name}
                </h1>
                <p className="text-[15px] sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-300 max-w-[62ch]">
                  {PROFILE.careerObjective}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  Explore Projects
                </a>
                <button
                  type="button"
                  onClick={() => setResumeOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <Download className="w-4 h-4" />
                  <span>View Resume PDF</span>
                </button>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-2 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-2 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right Column: Featured Final-Year Prototype Visual Container */}
            <div className="lg:col-span-5 flex flex-col">
              <button
                type="button"
                onClick={() => setSelectedProjectId(nirvachanProject.id)}
                className="group text-left flex-1 flex flex-col justify-between p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0E0E10] hover:border-blue-600/60 dark:hover:border-blue-500/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    Featured Final-Year Prototype
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-600 dark:text-blue-400 group-hover:translate-x-0.5 transition-transform">
                    <span>Inspect</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div className="flex-1 flex flex-col justify-center">
                  <ProjectArtwork kind="nirvachan" variant="hero" />
                </div>

                <div className="mt-4 pt-4 border-t border-zinc-200 dark:border-zinc-800 space-y-1">
                  <h2 className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                    {nirvachanProject.title}
                  </h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                    Flutter · FastAPI · PostgreSQL · Hash-Linked Audit · AI Anomaly Detection
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Full-width 4-Column Key Metrics Row directly below Hero Split */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-y border-zinc-200 dark:border-zinc-800 divide-y lg:divide-y-0 lg:divide-x divide-zinc-200 dark:divide-zinc-800">
            {KEY_METRICS.map((metric) => (
              <div key={metric.label} className="py-5 px-4 sm:px-6 first:pl-0">
                <p className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: Minimalist Project Gallery */}
        <section id="projects" className="py-12 sm:py-16 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="space-y-2">
              <p className="font-serif-editorial italic text-sm text-zinc-500 dark:text-zinc-400">
                Selected Engineering Works
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                Project Gallery
              </h2>
            </div>

            {/* Interactive Controls: Filter Segmented Tabs + Grid/List View Toggle */}
            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Filter projects by domain"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900"
              >
                {PROJECT_FILTERS.map((filter) => {
                  const active = projectFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setProjectFilter(filter)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                        active
                          ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-xs'
                          : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                      }`}
                    >
                      {filter}
                    </button>
                  );
                })}
              </div>

              <div
                role="group"
                aria-label="Gallery layout"
                className="inline-flex items-center gap-1 p-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                  aria-pressed={viewMode === 'grid'}
                  className={`inline-flex items-center justify-center w-8 h-8 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    viewMode === 'grid'
                      ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                  aria-pressed={viewMode === 'list'}
                  className={`inline-flex items-center justify-center w-8 h-8 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    viewMode === 'list'
                      ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => {
                const isWide = project.featured && projectFilter === 'All';
                return (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setSelectedProjectId(project.id)}
                    className={`group text-left flex flex-col justify-between p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#0E0E10] hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      isWide ? 'md:col-span-2 lg:col-span-2' : ''
                    }`}
                  >
                    <div className="space-y-4">
                      <ProjectArtwork kind={project.artwork} variant="card" />

                      <div className="flex items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                        <span className="truncate">
                          <span className="font-mono-tech mr-2 text-zinc-400 dark:text-zinc-500">
                            {project.index}
                          </span>
                          {project.projectType}
                        </span>
                        <ArrowUpRight className="w-4 h-4 shrink-0 text-zinc-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>

                      <div className="space-y-1.5">
                        <h3 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
                          {project.title}
                        </h3>
                        <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed line-clamp-2">
                          {project.summary}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-800/80">
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                        {project.technologies.join(' · ')}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800">
              {filteredProjects.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setSelectedProjectId(project.id)}
                  className="group w-full text-left py-5 px-2 sm:px-4 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center hover:bg-zinc-100/70 dark:hover:bg-zinc-900/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <div className="md:col-span-4 flex items-baseline gap-3">
                    <span className="font-mono-tech text-xs text-zinc-400 dark:text-zinc-500">
                      {project.index}
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {project.projectType}
                      </p>
                    </div>
                  </div>
                  <p className="md:col-span-5 text-sm text-zinc-600 dark:text-zinc-300 line-clamp-2">
                    {project.summary}
                  </p>
                  <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                    <span className="truncate">{project.technologies.slice(0, 3).join(' · ')}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-zinc-400 group-hover:text-blue-600 dark:group-hover:text-blue-400" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Section 3: Technical Skills & Academic Background */}
        <section id="skills" className="py-12 sm:py-16 border-b border-zinc-200 dark:border-zinc-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left: Technical Stack Matrix */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <p className="font-serif-editorial italic text-sm text-zinc-500 dark:text-zinc-400">
                  Core Capabilities
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                  Technical Stack
                </h2>
              </div>

              <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.category}
                    className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                  >
                    <h3 className="sm:col-span-4 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {group.category}
                    </h3>
                    <p className="sm:col-span-8 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Education & Personal Profile */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="font-serif-editorial italic text-sm text-zinc-500 dark:text-zinc-400">
                    Academic Record
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                    Education
                  </h2>
                </div>

                <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800">
                  {EDUCATION.map((edu) => (
                    <div key={edu.degree} className="py-4 space-y-1">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                          {edu.degree}
                        </h3>
                        <span className="font-mono-tech text-xs font-medium text-blue-600 dark:text-blue-400 shrink-0">
                          {edu.score}
                        </span>
                      </div>
                      <p className="text-sm text-zinc-600 dark:text-zinc-300">
                        {edu.institution}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {edu.location} <span aria-hidden="true">·</span> {edu.timeline}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  Key Strengths & Interests
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {PROFILE.strengths.join(' · ')}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  Languages: {PROFILE.languages.join(' · ')} — Immediate Joiner & Willing to Relocate
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Certifications */}
        <section id="credentials" className="py-12 sm:py-16 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="space-y-2">
              <p className="font-serif-editorial italic text-sm text-zinc-500 dark:text-zinc-400">
                Continuous Learning
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                Certifications
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter certifications"
              className="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900"
            >
              {CERT_FILTERS.map((filter) => {
                const active = certFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCertFilter(filter)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      active
                        ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-xs'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-zinc-200 dark:border-zinc-800">
            {filteredCertifications.map((cert) => (
              <div
                key={cert.id}
                className="py-5 px-1 md:odd:pr-8 md:even:pl-8 border-b border-zinc-200 dark:border-zinc-800 md:even:border-l md:even:border-zinc-200 md:dark:even:border-zinc-800 flex items-start gap-4"
              >
                <span className="font-mono-tech text-xs text-zinc-400 dark:text-zinc-500 pt-1 shrink-0">
                  {cert.index}
                </span>
                <div className="space-y-1 min-w-0">
                  <h3 className="text-sm sm:text-base font-semibold text-zinc-900 dark:text-zinc-100">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {cert.issuer} <span aria-hidden="true">·</span> {cert.domain}
                  </p>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed pt-0.5">
                    {cert.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 5: Contact */}
        <section id="contact" className="py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 space-y-3">
              <p className="font-serif-editorial italic text-sm text-zinc-500 dark:text-zinc-400">
                Open to Opportunities
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 text-balance">
                Let’s build data & engineering solutions together.
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 max-w-[52ch] leading-relaxed">
                Seeking entry-level Data Engineer, Data Scientist, and Python Developer roles. Available as an immediate joiner and willing to relocate.
              </p>
            </div>

            <div className="lg:col-span-6 divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800">
              <div className="py-4 flex items-center justify-between gap-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-3 text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors min-w-0"
                >
                  <Mail className="w-4 h-4 text-zinc-400 shrink-0" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-4 flex items-center justify-between gap-4">
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-3 text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors font-mono-tech"
                >
                  <Phone className="w-4 h-4 text-zinc-400 shrink-0" />
                  <span>{PROFILE.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-4 flex flex-wrap items-center justify-between gap-4 text-sm">
                <div className="flex items-center gap-6">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-zinc-700 dark:text-zinc-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
                <a
                  href={PROFILE.resumePath}
                  download="Polukonda_Dharani_Sai_Resume.pdf"
                  className="inline-flex items-center gap-1.5 font-medium text-blue-600 dark:text-blue-400 hover:underline underline-offset-4"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Resume PDF</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Minimalist Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
          <p>
            © 2026 {PROFILE.name} <span aria-hidden="true">·</span> {PROFILE.location}
          </p>
          <div className="flex items-center gap-5">
            <a href="#projects" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
              Projects
            </a>
            <a href="#skills" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
              Skills
            </a>
            <a href="#credentials" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">
              Certifications
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
        onNavigate={handleNavigateModal}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
