import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeftRight,
  ArrowUpRight,
  Database,
  ExternalLink,
  FolderGit2,
  Maximize2,
  Shield,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { TRANSLATIONS } from '../data/translations';
import { Language, ProjectCategory, ProjectItem, isValidUrl } from '../types/portfolio';
import { ProjectImage } from './ProjectImage';
import { SpotlightCard } from './SpotlightCard';

interface ProjectsSectionProps {
  lang: Language;
  category: ProjectCategory;
  onChangeCategory: (cat: ProjectCategory) => void;
  skillFilter: string | null;
  onClearSkillFilter: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = ['all', 'mobile', 'fullstack', 'ai', 'uiux'];

export function ProjectsSection({
  lang,
  category,
  onChangeCategory,
  skillFilter,
  onClearSkillFilter,
  onSelectProject,
}: ProjectsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const t = TRANSLATIONS[lang].projects;

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesCat = category === 'all' || project.categories.includes(category);
    if (!matchesCat) return false;
    if (!skillFilter) return true;
    const kw = skillFilter.toLowerCase();
    const haystack = [
      ...project.tags,
      project.title[lang],
      project.subtitle[lang],
      project.description[lang],
      ...project.highlights.map((h) => h[lang]),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(kw);
  });

  const imageProjectsCount = filteredProjects.filter((p) => p.images.length > 0).length;

  const renderStatusBadge = (project: ProjectItem) => {
    const { type, label, tooltip } = project.status;
    if (type === 'live') {
      return (
        <span
          title={tooltip?.[lang]}
          className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:text-emerald-300"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {label[lang]}
        </span>
      );
    }
    if (type === 'ondemand') {
      return (
        <span
          title={tooltip?.[lang]}
          className="inline-flex cursor-help items-center gap-1.5 rounded-full border border-amber-500/35 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-amber-700 dark:text-amber-300"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
          {label[lang]}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-indigo-700 dark:text-indigo-300">
        {label[lang]}
      </span>
    );
  };

  return (
    <section id="projects" className="scroll-mt-20 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-700 dark:text-indigo-400">
              {t.eyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              {t.title}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {t.subtitle}
            </p>
          </div>

          {/* Sliding Pill Filter */}
          <div className="inline-flex flex-wrap gap-1 rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-border-dark dark:bg-surface">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onChangeCategory(cat)}
                  className={`relative rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'text-slate-900 dark:text-white'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 32 }
                      }
                      className="absolute inset-0 rounded-lg bg-white shadow-sm dark:bg-surface-elevated dark:ring-1 dark:ring-indigo-500/30"
                    />
                  )}
                  <span className="relative z-10">{t.filters[cat]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Skill Filter Banner */}
        {skillFilter && (
          <div className="mt-5 flex items-center justify-between rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-4 py-2.5 text-xs">
            <div className="flex items-center gap-2 text-indigo-800 dark:text-indigo-200">
              <Sparkles className="h-4 w-4 text-indigo-500" />
              <span>{t.activeSkillFilter}</span>
              <span className="rounded-md bg-indigo-600 px-2 py-0.5 font-mono font-semibold text-white">
                {skillFilter}
              </span>
            </div>
            <button
              type="button"
              onClick={onClearSkillFilter}
              className="inline-flex items-center gap-1 font-mono font-semibold text-indigo-700 hover:underline dark:text-indigo-300"
            >
              <X className="h-3.5 w-3.5" />
              <span>{t.clearFilter}</span>
            </button>
          </div>
        )}

        {/* Balanced Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 p-10 text-center text-sm text-slate-500 dark:border-border-dark">
            {t.emptyResult}
          </div>
        ) : (
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {filteredProjects.map((project) => {
              const validLinks = project.links.filter((l) => isValidUrl(l.url));
              const quickLinks = validLinks.slice(0, 2);
              const coverImage = project.images[0];

              // Horizontal wide card for projects without images (Zalo Simulator)
              if (!coverImage) {
                return (
                  <SpotlightCard key={project.id} className="p-5 sm:p-6 lg:col-span-2">
                    <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
                      {/* Left: Project Info, Tags & Actions */}
                      <div className="lg:col-span-7">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          {renderStatusBadge(project)}
                          <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
                            {project.period}
                          </span>
                        </div>

                        <h3 className="mt-3 text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl">
                          {project.title[lang]}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-indigo-700 dark:text-indigo-400">
                          {project.role[lang]}
                        </p>

                        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {project.description[lang]}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.tags.slice(0, 5).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-border-dark dark:bg-obsidian dark:text-slate-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-4 dark:border-border-dark">
                          <div className="flex flex-wrap items-center gap-2">
                            {quickLinks.map((link) => (
                              <a
                                key={link.id}
                                href={link.url}
                                target="_blank"
                                rel="noreferrer"
                                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                                  link.primary
                                    ? 'bg-indigo-600 text-white hover:bg-indigo-500'
                                    : 'border border-slate-200 bg-white text-slate-700 hover:border-indigo-400/50 dark:border-border-dark dark:bg-obsidian dark:text-slate-200'
                                }`}
                              >
                                <FolderGit2 className="h-3.5 w-3.5" />
                                <span>{link.label[lang]}</span>
                              </a>
                            ))}
                          </div>

                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-500/10 dark:text-indigo-300"
                          >
                            <Maximize2 className="h-3.5 w-3.5" />
                            <span>{t.viewDetails}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Right: Compact SVG/HTML Real-time Flow Diagram */}
                      <div className="rounded-2xl border border-slate-200 bg-slate-50/90 p-4 dark:border-border-dark dark:bg-obsidian/70 lg:col-span-5">
                        <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                          {lang === 'vi' ? 'Luồng kiến trúc Real-time' : 'Real-time Architecture Flow'}
                        </p>

                        <div className="flex items-center justify-between gap-2">
                          <div className="flex-1 rounded-xl border border-indigo-500/30 bg-indigo-500/10 p-3 text-center">
                            <Smartphone className="mx-auto h-4 w-4 text-indigo-600 dark:text-indigo-300" />
                            <p className="mt-1 text-xs font-bold text-slate-900 dark:text-white">
                              React Native UI
                            </p>
                            <p className="font-mono text-[10px] text-slate-600 dark:text-slate-400">
                              TS • FlatList Opt
                            </p>
                          </div>

                          <ArrowLeftRight className="h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />

                          <div className="flex-1 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-center">
                            <Database className="mx-auto h-4 w-4 text-emerald-600 dark:text-emerald-300" />
                            <p className="mt-1 text-xs font-bold text-slate-900 dark:text-white">
                              Firebase Suite
                            </p>
                            <p className="font-mono text-[10px] text-slate-600 dark:text-slate-400">
                              Auth • Firestore • Storage
                            </p>
                          </div>
                        </div>

                        <div className="mt-3 grid grid-cols-3 gap-1.5 text-center font-mono text-[10px]">
                          <div className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-slate-700 dark:border-border-dark dark:bg-surface dark:text-slate-300">
                            <Shield className="mx-auto mb-0.5 h-3 w-3 text-indigo-500" />
                            Auth & Friends
                          </div>
                          <div className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-slate-700 dark:border-border-dark dark:bg-surface dark:text-slate-300">
                            <span className="mx-auto mb-1 block h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            Online/Offline
                          </div>
                          <div className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-slate-700 dark:border-border-dark dark:bg-surface dark:text-slate-300">
                            <span className="mx-auto mb-1 block h-1.5 w-1.5 rounded-full bg-cyan-500" />
                            Media Attachments
                          </div>
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                );
              }

              // Featured Image Projects: equal 2-column grid (or full width if only 1 image project matches filter)
              const spanFull = imageProjectsCount === 1;

              return (
                <SpotlightCard
                  key={project.id}
                  className={`flex flex-col overflow-hidden ${spanFull ? 'lg:col-span-2' : ''}`}
                >
                  {/* Full-bleed top screenshot area */}
                  <div className="w-full p-2 pb-0">
                    <ProjectImage
                      image={coverImage}
                      lang={lang}
                      compact
                      onClick={() => onSelectProject(project)}
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          {project.featured && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-cyan-500/35 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-cyan-700 dark:text-cyan-300">
                              <Sparkles className="h-3 w-3" />
                              {lang === 'vi' ? 'Nổi bật' : 'Featured'}
                            </span>
                          )}
                          {renderStatusBadge(project)}
                        </div>
                        <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
                          {project.period}
                        </span>
                      </div>

                      <h3 className="mt-3 text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl">
                        {project.title[lang]}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-indigo-700 dark:text-indigo-400">
                        {project.role[lang]}
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {project.description[lang]}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700 dark:border-border-dark dark:bg-obsidian dark:text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                        {project.tags.length > 4 && (
                          <span className="rounded-md border border-slate-200/70 px-2 py-0.5 font-mono text-[11px] text-slate-600 dark:border-border-dark dark:text-slate-400">
                            +{project.tags.length - 4}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Action Row (Max 2 quick links + Case Study button) */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-4 dark:border-border-dark">
                      <div className="flex flex-wrap items-center gap-2">
                        {quickLinks.map((link) => (
                          <a
                            key={link.id}
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                              link.primary
                                ? 'bg-indigo-600 text-white hover:bg-indigo-500'
                                : 'border border-slate-200 bg-white text-slate-700 hover:border-indigo-400/50 dark:border-border-dark dark:bg-obsidian dark:text-slate-200'
                            }`}
                          >
                            {link.kind === 'github' ? (
                              <FolderGit2 className="h-3.5 w-3.5" />
                            ) : (
                              <ExternalLink className="h-3.5 w-3.5" />
                            )}
                            <span>{link.label[lang]}</span>
                          </a>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-500/10 dark:text-indigo-300"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>{t.viewDetails}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
