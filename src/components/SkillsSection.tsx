import { Cpu, Database, GraduationCap, Languages, Layout, Server, Smartphone } from 'lucide-react';
import { PROFILE, SKILL_GROUPS } from '../data/profile';
import { TRANSLATIONS } from '../data/translations';
import { Language } from '../types/portfolio';
import { SpotlightCard } from './SpotlightCard';

interface SkillsSectionProps {
  lang: Language;
  activeSkill: string | null;
  onSelectSkill: (keyword: string) => void;
}

export function SkillsSection({ lang, activeSkill, onSelectSkill }: SkillsSectionProps) {
  const t = TRANSLATIONS[lang].skills;

  const iconMap = {
    smartphone: Smartphone,
    layout: Layout,
    server: Server,
    cpu: Cpu,
    database: Database,
  };

  return (
    <section
      id="skills"
      className="scroll-mt-20 border-t border-slate-200/70 bg-slate-100/40 py-16 dark:border-border-dark/70 dark:bg-surface/30 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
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

        {/* Bento Grid of Technical Skills */}
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => {
            const Icon = iconMap[group.iconName];
            return (
              <SpotlightCard key={group.id} enableTilt={false} className="p-5">
                <div className="mb-4 flex items-center gap-2.5 border-b border-slate-200/80 pb-3 dark:border-border-dark">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-500/25 bg-indigo-500/10 text-indigo-600 dark:text-indigo-300">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    {group.title[lang]}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const isSelected =
                      Boolean(skill.filterKeyword) && activeSkill === skill.filterKeyword;
                    const clickable = Boolean(skill.filterKeyword);
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        disabled={!clickable}
                        onClick={() => skill.filterKeyword && onSelectSkill(skill.filterKeyword)}
                        title={skill.note?.[lang]}
                        className={`group/chip inline-flex flex-col items-start rounded-lg border px-2.5 py-1.5 text-left transition-all ${
                          isSelected
                            ? 'border-indigo-500 bg-indigo-600 text-white'
                            : clickable
                            ? 'border-slate-200 bg-slate-50 text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/70 dark:border-border-dark dark:bg-obsidian dark:text-slate-200 dark:hover:border-indigo-500/60 dark:hover:bg-surface-elevated'
                            : 'cursor-default border-slate-200/80 bg-slate-50/60 text-slate-700 dark:border-border-dark dark:bg-obsidian/60 dark:text-slate-300'
                        }`}
                      >
                        <span className="font-mono text-xs font-medium">{skill.name}</span>
                        {skill.note && (
                          <span
                            className={`text-[10px] ${
                              isSelected
                                ? 'text-indigo-100'
                                : 'text-slate-500 dark:text-slate-400'
                            }`}
                          >
                            {skill.note[lang]}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </SpotlightCard>
            );
          })}

          {/* Education & Languages Card */}
          <SpotlightCard enableTilt={false} className="p-5">
            <div className="mb-4 flex items-center gap-2.5 border-b border-slate-200/80 pb-3 dark:border-border-dark">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-500/25 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300">
                <GraduationCap className="h-4 w-4" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {t.educationTitle}
              </h3>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {PROFILE.education.school[lang]}
                </p>
                <p className="mt-0.5 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                  {PROFILE.education.major[lang]} • {PROFILE.education.period}
                </p>
                <p className="mt-1 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                  {PROFILE.education.milestone[lang]}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {PROFILE.education.foundations[lang]}
                </p>
              </div>

              <div className="border-t border-slate-200/80 pt-3 dark:border-border-dark">
                <div className="mb-2 flex items-center gap-1.5 font-mono text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <Languages className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                  <span>{lang === 'vi' ? 'Ngoại ngữ' : 'Languages'}</span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                  {PROFILE.languages.map((item) => (
                    <li key={item.name.en}>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {item.name[lang]}:{' '}
                      </span>
                      <span>{item.level[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
