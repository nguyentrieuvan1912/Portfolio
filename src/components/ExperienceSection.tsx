import { useState } from 'react';
import {
  Briefcase,
  ChevronDown,
  ChevronUp,
  Cpu,
  GitMerge,
  Lock,
  ShieldAlert,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/profile';
import { ALPHALOGY_EXPERIENCE } from '../data/projects';
import { TRANSLATIONS } from '../data/translations';
import { Language } from '../types/portfolio';
import { ProjectImage } from './ProjectImage';
import { SpotlightCard } from './SpotlightCard';
import { TechFlowDiagram } from './TechFlowDiagram';

interface ExperienceSectionProps {
  lang: Language;
  highlightedSkill?: string | null;
}

export function ExperienceSection({ lang, highlightedSkill }: ExperienceSectionProps) {
  const [showKotlinDiagram, setShowKotlinDiagram] = useState(true);
  const exp = ALPHALOGY_EXPERIENCE;
  const t = TRANSLATIONS[lang].experience;

  return (
    <section
      id="experience"
      className="scroll-mt-20 border-y border-slate-200/70 bg-slate-100/40 py-14 dark:border-border-dark/70 dark:bg-surface/30 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-700 dark:text-indigo-400">
            {t.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            {t.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {t.subtitle}
          </p>
        </div>

        {/* Main Alphalogy Card */}
        <SpotlightCard enableTilt={false} className="mt-10 p-5 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left: NDA Story & Engineering Workflow */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 font-mono text-xs font-semibold text-amber-700 dark:text-amber-300">
                  <Lock className="h-3.5 w-3.5" />
                  {exp.badge[lang]}
                </span>
                <span className="font-mono text-xs text-slate-600 dark:text-slate-400">
                  {exp.period} • {exp.durationNote[lang]}
                </span>
              </div>

              <div className="mt-4 flex items-start gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300">
                  <Briefcase className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {exp.company[lang]}
                  </h3>
                  <p className="text-sm font-medium text-indigo-700 dark:text-indigo-400">
                    {exp.role[lang]}
                  </p>
                </div>
              </div>

              {/* NDA Guardrail Notice */}
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-500/25 bg-amber-500/5 p-3.5 text-xs text-amber-800 dark:text-amber-200/90">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                <div>
                  <span className="font-semibold">{t.ndaTitle}: </span>
                  <span>{exp.ndaNotice[lang]}</span>
                </div>
              </div>

              {/* Highlights */}
              <div className="mt-5">
                <h4 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  {t.highlightsTitle}
                </h4>
                <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {exp.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                      <span>{item[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Professional Scope Note */}
              <p className="mt-4 rounded-xl border border-slate-200/80 bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 dark:border-border-dark dark:bg-obsidian/70 dark:text-slate-300">
                {exp.honestNote[lang]}
              </p>

              {/* Tags */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {exp.tags.map((tag) => {
                  const isHighlighted =
                    Boolean(highlightedSkill) &&
                    tag.toLowerCase().includes(highlightedSkill!.toLowerCase());
                  return (
                    <span
                      key={tag}
                      className={`rounded-md border px-2.5 py-1 font-mono text-xs transition-colors ${
                        isHighlighted
                          ? 'border-indigo-500 bg-indigo-600 font-semibold text-white'
                          : 'border-slate-200 bg-white text-slate-700 dark:border-border-dark dark:bg-obsidian dark:text-slate-300'
                      }`}
                    >
                      {tag}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Right: Abstract Engineering Architecture Card (Replacing NDA Screenshots) */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/90 p-5 dark:border-border-dark dark:bg-obsidian/80 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-border-dark">
                  <span className="font-mono text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {lang === 'vi' ? 'Quy trình Kỹ thuật Production' : 'Production Engineering Workflow'}
                  </span>
                  <span className="rounded bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                    {lang === 'vi' ? 'Bảo mật NDA' : 'NDA Safe View'}
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-border-dark dark:bg-surface">
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold text-indigo-700 dark:text-indigo-400">
                      <Smartphone className="h-4 w-4" />
                      <span>Flutter + GetX + Mobile Ads SDK</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {lang === 'vi'
                        ? 'Chuyển đổi thiết kế Figma sang UI Flutter mượt mà và theo dõi Show Rate quảng cáo.'
                        : 'Translated Figma specs into responsive Flutter flows while monitoring Ad Show Rate.'}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-border-dark dark:bg-surface">
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-400">
                      <GitMerge className="h-4 w-4" />
                      <span>Agile/Scrum & GitLab Merge Request</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {lang === 'vi'
                        ? 'Branching theo feature, debug qua log và review code chéo cùng team mobile.'
                        : 'Feature branching, runtime log debugging, and peer Merge Request reviews.'}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-border-dark dark:bg-surface">
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      <Cpu className="h-4 w-4" />
                      <span>Claude Code & AI API Flow</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {lang === 'vi'
                        ? 'Phân tích codebase lớn, rà soát edge-case và tiếp cận luồng tích hợp API AI.'
                        : 'Codebase comprehension, edge-case checks, and exploring UI-to-AI API integration.'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 border-t border-slate-200 pt-3 font-mono text-[11px] text-slate-600 dark:border-border-dark dark:text-slate-400">
                {exp.period} • {PROFILE.location[lang]}
              </div>
            </div>
          </div>

          {/* 3 Training Mini-Projects Sub-grid */}
          <div className="mt-8 border-t border-slate-200 pt-7 dark:border-border-dark">
            <h4 className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              {t.miniProjectsTitle}
            </h4>

            <div className="grid gap-4 md:grid-cols-3">
              {exp.miniProjects.map((mini) => (
                <div
                  key={mini.id}
                  className={`flex flex-col justify-between rounded-2xl border p-4 transition-colors ${
                    mini.featured
                      ? 'border-indigo-500/40 bg-indigo-500/[0.04] md:col-span-3 dark:border-indigo-500/40'
                      : 'border-slate-200 bg-white/80 dark:border-border-dark dark:bg-obsidian/70'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {mini.featured && <Sparkles className="h-4 w-4 text-indigo-500" />}
                        <h5 className="text-sm font-bold text-slate-900 dark:text-white">
                          {mini.title[lang]}
                        </h5>
                      </div>
                      <span className="rounded-md border border-indigo-500/25 bg-indigo-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-indigo-700 dark:text-indigo-300">
                        {mini.tag}
                      </span>
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {mini.summary[lang]}
                    </p>

                    {mini.problemAndFix && (
                      <p className="mt-2.5 rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-3 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                        {mini.problemAndFix[lang]}
                      </p>
                    )}

                    {mini.images.length > 0 && (
                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        {mini.images.map((img, idx) => (
                          <ProjectImage key={idx} image={img} lang={lang} compact />
                        ))}
                      </div>
                    )}

                    {mini.diagramId && (
                      <div className="mt-3">
                        <button
                          type="button"
                          onClick={() => setShowKotlinDiagram((s) => !s)}
                          className="mb-2 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-indigo-700 hover:underline dark:text-indigo-400"
                        >
                          <span>{t.viewCaseStudy}</span>
                          {showKotlinDiagram ? (
                            <ChevronUp className="h-3.5 w-3.5" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" />
                          )}
                        </button>
                        {showKotlinDiagram && (
                          <TechFlowDiagram diagramId={mini.diagramId} lang={lang} />
                        )}
                      </div>
                    )}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {mini.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:border-border-dark dark:bg-surface dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
