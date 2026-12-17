import { useState } from 'react';
import { Command, Globe, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { TRANSLATIONS } from '../data/translations';
import { Language, Theme } from '../types/portfolio';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  theme: Theme;
  onToggleTheme: () => void;
  onOpenPalette: () => void;
}

export function Navbar({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  onOpenPalette,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[lang].nav;

  const navItems = [
    { href: '#projects', label: t.projects },
    { href: '#experience', label: t.experience },
    { href: '#design', label: t.design },
    { href: '#skills', label: t.skills },
    { href: '#contact', label: t.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl dark:border-border-dark/80 dark:bg-obsidian/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-500/30 bg-gradient-to-br from-indigo-500/15 to-cyan-500/15 font-mono text-xs font-bold text-indigo-600 transition-transform group-hover:scale-105 dark:text-indigo-300">
            {PROFILE.monogram}
          </span>
          <span className="hidden sm:inline">{PROFILE.name}</span>
          <span className="inline sm:hidden">{PROFILE.shortName}</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-surface-elevated dark:hover:text-slate-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-100/80 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-indigo-400/50 hover:text-slate-900 dark:border-border-dark dark:bg-surface dark:text-slate-400 dark:hover:border-indigo-500/50 dark:hover:text-slate-200"
            title="Command Palette (Ctrl + K)"
          >
            <Command className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">{t.searchShortcut}</span>
            <kbd className="hidden rounded border border-slate-300 bg-white px-1.5 py-0.5 font-mono text-[10px] text-slate-500 dark:border-slate-700 dark:bg-obsidian dark:text-slate-400 sm:inline">
              Ctrl+K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Switch language"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-xs font-semibold text-slate-700 transition-colors hover:border-indigo-400/50 hover:text-indigo-600 dark:border-border-dark dark:bg-surface dark:text-slate-300 dark:hover:border-indigo-500/50 dark:hover:text-indigo-300"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{lang === 'vi' ? 'VI' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-indigo-400/50 hover:text-indigo-600 dark:border-border-dark dark:bg-surface dark:text-slate-300 dark:hover:border-indigo-500/50 dark:hover:text-indigo-300"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 dark:border-border-dark dark:bg-surface dark:text-slate-300 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 dark:border-border-dark dark:bg-obsidian md:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-surface"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
