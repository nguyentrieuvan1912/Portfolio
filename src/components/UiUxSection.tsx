import { ArrowUpRight, ExternalLink, Figma, Layers, Palette, Sparkles } from 'lucide-react';
import { UIUX_SHOWCASE_CONFIG } from '../data/projects';
import { TRANSLATIONS } from '../data/translations';
import { Language, isValidUrl } from '../types/portfolio';

interface UiUxSectionProps {
  lang: Language;
  onOpenProject: (projectId: string) => void;
}

export function UiUxSection({ lang, onOpenProject }: UiUxSectionProps) {
  const t = TRANSLATIONS[lang].design;
  const hasFigma = isValidUrl(UIUX_SHOWCASE_CONFIG.figmaPortfolioUrl);
  const hasBehance = isValidUrl(UIUX_SHOWCASE_CONFIG.behanceUrl);

  const pillars = [
    { icon: Palette, label: 'Design System' },
    { icon: Layers, label: 'Auto Layout' },
    { icon: Sparkles, label: '3D Showcase' },
    { icon: Figma, label: 'Snap-scroll' },
  ];

  return (
    <section id="design" className="scroll-mt-20 py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm dark:border-border-dark dark:bg-surface/95 lg:flex-row lg:items-center lg:p-6">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-400">
              {t.eyebrow}
            </p>
            <h2 className="mt-1 text-lg font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-xl">
              {t.title}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
              {t.subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:items-end">
            {/* Compact Craft Badges */}
            <div className="flex flex-wrap gap-2">
              {pillars.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-border-dark dark:bg-obsidian dark:text-slate-300"
                >
                  <Icon className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                  <span>{label}</span>
                </span>
              ))}
            </div>

            {/* Quick Links to Live Shipped UI Modals + Optional Figma/Behance */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onOpenProject('cleanmaster')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-3 py-1.5 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-500/20 dark:text-indigo-300"
              >
                <span>{lang === 'vi' ? 'Xem UI CleanMaster' : 'Inspect CleanMaster UI'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => onOpenProject('watch-store')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-800 transition-colors hover:bg-cyan-500/20 dark:text-cyan-300"
              >
                <span>{lang === 'vi' ? 'Xem UI Watch Store' : 'Inspect Watch Store UI'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>

              {hasFigma && (
                <a
                  href={UIUX_SHOWCASE_CONFIG.figmaPortfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-indigo-400 dark:border-border-dark dark:bg-obsidian dark:text-slate-200"
                >
                  <Figma className="h-3.5 w-3.5 text-indigo-500" />
                  <span>Figma</span>
                  <ExternalLink className="h-3 w-3 opacity-70" />
                </a>
              )}

              {hasBehance && (
                <a
                  href={UIUX_SHOWCASE_CONFIG.behanceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-indigo-400 dark:border-border-dark dark:bg-obsidian dark:text-slate-200"
                >
                  <span>Behance</span>
                  <ExternalLink className="h-3 w-3 opacity-70" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
