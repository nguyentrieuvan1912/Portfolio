import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  FolderGit2,
  Globe,
  Moon,
  Search,
  Sparkles,
  Sun,
  Tag,
  X,
} from 'lucide-react';
import { PROFILE, SKILL_GROUPS } from '../data/profile';
import { ALPHALOGY_EXPERIENCE, PROJECTS } from '../data/projects';
import { TRANSLATIONS } from '../data/translations';
import { Language, Theme } from '../types/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  theme: Theme;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onSelectProject: (projectId: string) => void;
  onSelectSkill: (skillKeyword: string) => void;
  onScrollToExperience: () => void;
}

export function CommandPalette({
  open,
  onClose,
  lang,
  theme,
  onToggleLang,
  onToggleTheme,
  onSelectProject,
  onSelectSkill,
  onScrollToExperience,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const t = TRANSLATIONS[lang].palette;

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const allSkills = useMemo(() => {
    const items: { name: string; keyword: string }[] = [];
    for (const group of SKILL_GROUPS) {
      for (const s of group.skills) {
        if (s.filterKeyword) {
          items.push({ name: s.name, keyword: s.filterKeyword });
        }
      }
    }
    return items;
  }, []);

  const q = query.trim().toLowerCase();

  const matchedProjects = useMemo(() => {
    const base = [
      ...PROJECTS.map((p) => ({
        id: p.id,
        title: p.title[lang],
        subtitle: p.subtitle[lang],
        tags: p.tags.join(' '),
        isExperience: false,
      })),
      {
        id: ALPHALOGY_EXPERIENCE.id,
        title: `${ALPHALOGY_EXPERIENCE.company[lang]} — ${ALPHALOGY_EXPERIENCE.role[lang]}`,
        subtitle: ALPHALOGY_EXPERIENCE.durationNote[lang],
        tags: ALPHALOGY_EXPERIENCE.tags.join(' '),
        isExperience: true,
      },
    ];
    if (!q) return base;
    return base.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.tags.toLowerCase().includes(q)
    );
  }, [lang, q]);

  const matchedSkills = useMemo(() => {
    if (!q) return allSkills.slice(0, 8);
    return allSkills.filter(
      (s) => s.name.toLowerCase().includes(q) || s.keyword.toLowerCase().includes(q)
    );
  }, [allSkills, q]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1600);
    } catch {
      // ignore clipboard errors in restricted contexts
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 px-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-border-dark dark:bg-surface"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3 dark:border-border-dark">
          <Search className="h-4 w-4 shrink-0 text-slate-400" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.placeholder}
            className="w-full bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none dark:text-slate-100"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-surface-elevated dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[62vh] space-y-4 overflow-y-auto p-3">
          {/* Projects & Experience */}
          {matchedProjects.length > 0 && (
            <div>
              <p className="mb-1.5 px-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {t.sections.projects}
              </p>
              <div className="space-y-1">
                {matchedProjects.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      if (item.isExperience) {
                        onScrollToExperience();
                      } else {
                        onSelectProject(item.id);
                      }
                      onClose();
                    }}
                    className="flex w-full items-start gap-3 rounded-xl px-3 py-2 text-left transition-colors hover:bg-indigo-500/10"
                  >
                    <FolderGit2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {item.title}
                      </p>
                      <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                        {item.subtitle}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Skills Filter */}
          {matchedSkills.length > 0 && (
            <div>
              <p className="mb-1.5 px-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {t.sections.skills}
              </p>
              <div className="flex flex-wrap gap-1.5 px-2">
                {matchedSkills.map((skill) => (
                  <button
                    key={skill.name}
                    type="button"
                    onClick={() => {
                      onSelectSkill(skill.keyword);
                      onClose();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 transition-colors hover:border-indigo-500/60 hover:bg-indigo-500/10 hover:text-indigo-600 dark:border-border-dark dark:bg-obsidian dark:text-slate-300 dark:hover:text-indigo-300"
                  >
                    <Tag className="h-3 w-3 text-cyan-500" />
                    <span>{skill.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quick Actions */}
          <div>
            <p className="mb-1.5 px-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {t.sections.actions}
            </p>
            <div className="space-y-1">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-surface-elevated"
              >
                <span className="flex items-center gap-2.5">
                  {copiedEmail ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4 text-indigo-500" />
                  )}
                  <span>{t.actions.copyEmail}</span>
                </span>
                {copiedEmail && (
                  <span className="font-mono text-xs text-emerald-500">Copied</span>
                )}
              </button>

              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noreferrer"
                onClick={onClose}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-surface-elevated"
              >
                <span className="flex items-center gap-2.5">
                  <Sparkles className="h-4 w-4 text-cyan-500" />
                  <span>{t.actions.openGithub}</span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-slate-400" />
              </a>

              <button
                type="button"
                onClick={() => {
                  onToggleTheme();
                  onClose();
                }}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-surface-elevated"
              >
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4 text-amber-400" />
                ) : (
                  <Moon className="h-4 w-4 text-indigo-500" />
                )}
                <span>{t.actions.toggleTheme}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onToggleLang();
                  onClose();
                }}
                className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-surface-elevated"
              >
                <Globe className="h-4 w-4 text-emerald-500" />
                <span>{t.actions.toggleLang}</span>
              </button>
            </div>
          </div>

          {matchedProjects.length === 0 && matchedSkills.length === 0 && (
            <p className="py-6 text-center text-sm text-slate-500">{t.noResults}</p>
          )}
        </div>

        <div className="border-t border-slate-200 bg-slate-50 px-4 py-2 font-mono text-[11px] text-slate-500 dark:border-border-dark dark:bg-obsidian">
          {t.escHint}
        </div>
      </div>
    </div>
  );
}
