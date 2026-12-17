import { useEffect, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Figma,
  FolderGit2,
  Monitor,
  Play,
  Smartphone,
  Users,
  X,
  ZoomIn,
} from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';
import { Language, ProjectItem, ProjectLink, isValidUrl } from '../types/portfolio';
import { ProjectImage } from './ProjectImage';
import { TechFlowDiagram } from './TechFlowDiagram';

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Language;
  onClose: () => void;
}

export function ProjectModal({ project, lang, onClose }: ProjectModalProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [frameMode, setFrameMode] = useState<'auto' | 'desktop' | 'mobile'>('auto');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [copiedLinkId, setCopiedLinkId] = useState<string | null>(null);
  const t = TRANSLATIONS[lang].modal;

  useEffect(() => {
    setActiveSlide(0);
    setFrameMode('auto');
    setLightboxOpen(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxOpen) {
          setLightboxOpen(false);
        } else {
          onClose();
        }
      }
      if (project.images.length > 1) {
        if (e.key === 'ArrowRight') {
          setActiveSlide((s) => (s + 1) % project.images.length);
        } else if (e.key === 'ArrowLeft') {
          setActiveSlide((s) => (s - 1 + project.images.length) % project.images.length);
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, lightboxOpen, onClose]);

  if (!project) return null;

  const validLinks = project.links.filter((l) => isValidUrl(l.url));
  const currentImage = project.images[activeSlide];
  const mobileImages = project.images
    .map((img, idx) => ({ img, idx }))
    .filter(({ img }) => img.frame === 'mobile');

  const showSideBySideMobile =
    frameMode !== 'desktop' &&
    currentImage?.frame === 'mobile' &&
    mobileImages.length === 2;

  const handleCopyUrl = async (link: ProjectLink) => {
    try {
      await navigator.clipboard.writeText(link.url);
      setCopiedLinkId(link.id);
      setTimeout(() => setCopiedLinkId(null), 1500);
    } catch {
      // ignore clipboard errors
    }
  };

  const renderLinkIcon = (kind: ProjectLink['kind']) => {
    switch (kind) {
      case 'github':
        return <FolderGit2 className="h-3.5 w-3.5" />;
      case 'apk':
        return <Download className="h-3.5 w-3.5" />;
      case 'figma':
        return <Figma className="h-3.5 w-3.5" />;
      case 'video':
        return <Play className="h-3.5 w-3.5" />;
      default:
        return <ExternalLink className="h-3.5 w-3.5" />;
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-sm sm:p-6"
        onClick={onClose}
      >
        <div
          className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-border-dark dark:bg-surface"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Modal Header */}
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-border-dark sm:px-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-600 dark:text-slate-400">
                <span>{project.period}</span>
                <span>•</span>
                <span>{project.teamSize[lang]}</span>
              </div>
              <h3 className="mt-1 text-lg font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-xl">
                {project.title[lang]}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-indigo-700 dark:text-indigo-400">
                {project.role[lang]}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.close}
              className="rounded-lg border border-slate-200 p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-border-dark dark:text-slate-400 dark:hover:bg-surface-elevated dark:hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Scrollable Body */}
          <div className="space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
            {/* 3-line Executive Summary */}
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-border-dark dark:bg-obsidian/60">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                  {t.problem}
                </span>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {project.summary.problem[lang]}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-border-dark dark:bg-obsidian/60">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                  {t.role}
                </span>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {project.summary.role[lang]}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-border-dark dark:bg-obsidian/60">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {t.outcome}
                </span>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {project.summary.outcome[lang]}
                </p>
              </div>
            </div>

            {/* Links Bar (Auto-hides any [TODO_...] entries) */}
            {validLinks.length > 0 && (
              <div>
                <h4 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  {t.linksHeading}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {validLinks.map((link) => (
                    <div
                      key={link.id}
                      className="inline-flex items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-border-dark dark:bg-obsidian"
                    >
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold transition-colors ${
                          link.primary
                            ? 'bg-indigo-600 text-white hover:bg-indigo-500'
                            : 'text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-surface-elevated'
                        }`}
                      >
                        {renderLinkIcon(link.kind)}
                        <span>{link.label[lang]}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyUrl(link)}
                        title={t.copyUrl}
                        className="border-l border-slate-200 px-2.5 py-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-indigo-600 dark:border-border-dark dark:hover:bg-surface-elevated dark:hover:text-indigo-400"
                      >
                        {copiedLinkId === link.id ? (
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  ))}
                </div>
                {project.status.tooltip && (
                  <p className="mt-2 font-mono text-[11px] text-amber-700 dark:text-amber-400">
                    * {project.status.label[lang]}: {project.status.tooltip[lang]}
                  </p>
                )}
              </div>
            )}

            {/* Image Carousel + Desktop/Mobile Frame Toggle */}
            {project.images.length > 0 && currentImage && (
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                      {t.galleryHeading} ({activeSlide + 1}/{project.images.length})
                    </h4>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                      <ZoomIn className="h-3 w-3" />
                      {t.zoomHint}
                    </span>
                  </div>

                  {/* Frame Toggle */}
                  <div className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100 p-0.5 dark:border-border-dark dark:bg-obsidian">
                    <button
                      type="button"
                      onClick={() => setFrameMode('auto')}
                      className={`rounded-md px-2 py-1 font-mono text-[11px] ${
                        frameMode === 'auto'
                          ? 'bg-white font-semibold text-slate-900 shadow-sm dark:bg-surface-elevated dark:text-white'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {lang === 'vi' ? 'Tự động' : 'Auto'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setFrameMode('desktop')}
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono text-[11px] ${
                        frameMode === 'desktop'
                          ? 'bg-white font-semibold text-slate-900 shadow-sm dark:bg-surface-elevated dark:text-white'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      <Monitor className="h-3 w-3" />
                      <span>Desktop</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFrameMode('mobile')}
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono text-[11px] ${
                        frameMode === 'mobile'
                          ? 'bg-white font-semibold text-slate-900 shadow-sm dark:bg-surface-elevated dark:text-white'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      <Smartphone className="h-3 w-3" />
                      <span>Mobile</span>
                    </button>
                  </div>
                </div>

                <div className="relative rounded-2xl border border-slate-200 bg-slate-100/70 p-3 dark:border-border-dark dark:bg-obsidian/60 sm:p-4">
                  {showSideBySideMobile ? (
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      {mobileImages.map(({ img, idx }) => (
                        <ProjectImage
                          key={img.src}
                          image={img}
                          lang={lang}
                          highlighted={idx === activeSlide}
                          onClick={() => {
                            setActiveSlide(idx);
                            setLightboxOpen(true);
                          }}
                        />
                      ))}
                    </div>
                  ) : (
                    <ProjectImage
                      image={currentImage}
                      lang={lang}
                      frameOverride={frameMode === 'auto' ? undefined : frameMode}
                      onClick={() => setLightboxOpen(true)}
                    />
                  )}

                  {project.images.length > 1 && (
                    <div className="mt-4 flex items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setActiveSlide(
                            (s) => (s - 1 + project.images.length) % project.images.length
                          )
                        }
                        className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-700 hover:border-indigo-400 dark:border-border-dark dark:bg-surface dark:text-slate-200"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <div className="flex gap-1.5">
                        {project.images.map((_, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => setActiveSlide(i)}
                            className={`h-2 rounded-full transition-all ${
                              i === activeSlide
                                ? 'w-6 bg-indigo-500'
                                : 'w-2 bg-slate-300 dark:bg-slate-700'
                            }`}
                          />
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveSlide((s) => (s + 1) % project.images.length)
                        }
                        className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-700 hover:border-indigo-400 dark:border-border-dark dark:bg-surface dark:text-slate-200"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Interactive Architecture Diagram */}
            {project.diagramId && (
              <div>
                <h4 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  {t.architectureHeading}
                </h4>
                <TechFlowDiagram diagramId={project.diagramId} lang={lang} />
              </div>
            )}

            {/* Detailed Implementation Bullets */}
            <div>
              <h4 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                {t.detailsHeading}
              </h4>
              <ul className="space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {project.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Ownership Transparency */}
            {project.ownership && (
              <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4">
                <div className="mb-1 flex items-center gap-2 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  <Users className="h-4 w-4" />
                  <span>{t.teamOwnership}</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {project.ownership[lang]}
                </p>
              </div>
            )}

            {/* Technical Decisions */}
            {project.technicalDecisions && project.technicalDecisions.length > 0 && (
              <div>
                <h4 className="mb-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  {t.techDecisions}
                </h4>
                <ul className="space-y-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {project.technicalDecisions.map((dec, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="font-mono text-cyan-600 dark:text-cyan-400">→</span>
                      <span>{dec[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Full Tag List */}
            <div className="flex flex-wrap gap-1.5 border-t border-slate-200 pt-4 dark:border-border-dark">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 dark:border-border-dark dark:bg-obsidian dark:text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && currentImage && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/95 p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute right-4 top-4 rounded-xl border border-white/20 bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>

          {project.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveSlide(
                    (s) => (s - 1 + project.images.length) % project.images.length
                  );
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 rounded-xl border border-white/20 bg-white/10 p-2.5 text-white hover:bg-white/20"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveSlide((s) => (s + 1) % project.images.length);
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-xl border border-white/20 bg-white/10 p-2.5 text-white hover:bg-white/20"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div
            className="flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentImage.src}
              alt={currentImage.alt[lang]}
              className="max-h-[90vh] max-w-[95vw] rounded-xl object-contain shadow-2xl"
            />
            <p className="text-center font-mono text-xs text-slate-300">
              {currentImage.caption[lang]}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
