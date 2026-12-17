import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Cpu,
  Download,
  GraduationCap,
  Layers,
  MapPin,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { PROFILE, getActiveCvDownloads } from '../data/profile';
import { TRANSLATIONS } from '../data/translations';
import { Language } from '../types/portfolio';
import { SpotlightCard } from './SpotlightCard';

interface HeroSectionProps {
  lang: Language;
  onSelectPillarProject: (projectId: string) => void;
}

export function HeroSection({ lang, onSelectPillarProject }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [cvOpen, setCvOpen] = useState(false);
  const t = TRANSLATIONS[lang].hero;
  const activeCvs = getActiveCvDownloads();

  const pillarIcons: Record<string, typeof Smartphone> = {
    mobile: Smartphone,
    fullstack: Layers,
    ai: Cpu,
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/70 dark:border-border-dark/70"
    >
      {/* Subtle Ambient Glow + Grid */}
      <div aria-hidden="true" className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-500/15 via-cyan-400/10 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 lg:gap-10">
          {/* Left Column: Identity, Positioning & CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="md:col-span-7"
          >
            {/* Availability Status Pill */}
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{PROFILE.availability[lang]}</span>
            </div>

            <p className="mb-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-indigo-700 dark:text-indigo-400">
              {PROFILE.name}
            </p>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 [text-wrap:balance] dark:text-white sm:text-4xl lg:text-[2.5rem] lg:leading-[1.15]">
              {PROFILE.headline[lang]}
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
              {PROFILE.subHeadline[lang]}
            </p>

            {/* Quick Metadata Strip */}
            <div className="mt-5 flex flex-wrap gap-2.5 text-xs text-slate-700 dark:text-slate-300">
              <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/90 px-3 py-1.5 dark:border-border-dark dark:bg-surface/80">
                <MapPin className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
                <span>{PROFILE.location[lang]}</span>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white/90 px-3 py-1.5 dark:border-border-dark dark:bg-surface/80">
                <GraduationCap className="h-3.5 w-3.5 text-cyan-700 dark:text-cyan-400" />
                <span>
                  {PROFILE.education.school[lang]} ({PROFILE.education.period})
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition-all hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/60"
              >
                <span>{t.viewProjects}</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              {/* CV Download — automatically hidden when no CV URL is configured */}
              {activeCvs.length === 1 && (
                <a
                  href={activeCvs[0].url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-indigo-400 dark:border-border-dark dark:bg-surface dark:text-slate-200 dark:hover:border-indigo-500/50"
                >
                  <Download className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  <span>{activeCvs[0].label[lang]}</span>
                </a>
              )}

              {activeCvs.length > 1 && (
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setCvOpen((o) => !o)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-indigo-400 dark:border-border-dark dark:bg-surface dark:text-slate-200 dark:hover:border-indigo-500/50"
                  >
                    <Download className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                    <span>{t.downloadCv}</span>
                    <ChevronDown className="h-3.5 w-3.5 opacity-70" />
                  </button>
                  {cvOpen && (
                    <div className="absolute left-0 z-20 mt-2 w-60 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl dark:border-border-dark dark:bg-surface-elevated">
                      {activeCvs.map((cv) => (
                        <a
                          key={cv.id}
                          href={cv.url}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => setCvOpen(false)}
                          className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-surface"
                        >
                          <span>{cv.label[lang]}</span>
                          <Download className="h-3.5 w-3.5 text-indigo-500" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              )}

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white/80 px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-white dark:border-border-dark dark:bg-surface/80 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-surface"
              >
                <span>{t.contactMe}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Engineering Pillars Showcase */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="md:col-span-5"
          >
            <SpotlightCard className="p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between border-b border-slate-200/80 pb-2.5 dark:border-border-dark">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                    {t.showcaseHeader}
                  </span>
                </div>
                <span className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700" />
                  <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-slate-700" />
                  <span className="h-2 w-2 rounded-full bg-indigo-500/80" />
                </span>
              </div>

              <div className="space-y-2.5">
                {PROFILE.heroPillars.map((pillar) => {
                  const Icon = pillarIcons[pillar.id] || Layers;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => onSelectPillarProject(pillar.targetProjectId)}
                      className="group/item w-full rounded-xl border border-slate-200 bg-slate-50/90 p-3 text-left transition-all hover:border-indigo-400/70 hover:bg-indigo-50/50 dark:border-border-dark dark:bg-obsidian/70 dark:hover:border-indigo-500/50 dark:hover:bg-surface-elevated"
                    >
                      <div className="flex items-start justify-between gap-2.5">
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-indigo-500/25 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <span className="block font-mono text-[11px] font-semibold text-cyan-700 dark:text-cyan-400">
                              {pillar.badge}
                            </span>
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                              {pillar.title[lang]}
                            </h3>
                          </div>
                        </div>
                        <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-500 transition-transform group-hover/item:translate-x-0.5 group-hover/item:text-indigo-600 dark:text-slate-400 dark:group-hover/item:text-indigo-400" />
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                        {pillar.detail[lang]}
                      </p>
                    </button>
                  );
                })}
              </div>

              <p className="mt-3 text-center font-mono text-[11px] text-slate-600 dark:text-slate-400">
                {t.showcaseHint}
              </p>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
