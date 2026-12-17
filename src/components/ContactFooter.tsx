import { useState } from 'react';
import { Check, Copy, ExternalLink, FolderGit2, Mail, MapPin, Phone } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { TRANSLATIONS } from '../data/translations';
import { Language, isValidUrl } from '../types/portfolio';

interface ContactFooterProps {
  lang: Language;
}

export function ContactFooter({ lang }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);
  const t = TRANSLATIONS[lang].contact;
  const hasLinkedin = isValidUrl(PROFILE.contact.linkedin);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // fallback mailto
      window.location.href = `mailto:${PROFILE.contact.email}`;
    }
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-20 border-t border-slate-200/80 bg-white py-16 dark:border-border-dark dark:bg-obsidian"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-indigo-500/[0.06] via-white to-cyan-500/[0.06] p-6 dark:border-border-dark dark:from-indigo-500/10 dark:via-surface dark:to-cyan-500/10 sm:p-10">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-indigo-700 dark:text-indigo-400">
                {t.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                {t.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {t.subtitle}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-indigo-500" />
                  {PROFILE.location[lang]}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Mail className="h-3.5 w-3.5 text-cyan-500" />
                  {PROFILE.contact.email}
                </span>
                <a
                  href={`tel:${PROFILE.contact.phone}`}
                  className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-emerald-600 dark:hover:text-emerald-400"
                >
                  <Phone className="h-3.5 w-3.5 text-emerald-500" />
                  {PROFILE.contact.phone}
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-glow transition-all hover:bg-indigo-500"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? t.emailCopied : t.copyEmail}</span>
              </button>

              <a
                href={PROFILE.contact.zaloUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-indigo-400 dark:border-border-dark dark:bg-obsidian dark:text-slate-200 dark:hover:border-indigo-500/50"
              >
                <Phone className="h-4 w-4 text-emerald-500" />
                <span>{t.zaloCta}: {PROFILE.contact.phone}</span>
              </a>

              <a
                href={`tel:${PROFILE.contact.phone}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-emerald-500/60 dark:border-border-dark dark:bg-obsidian dark:text-slate-200 dark:hover:border-emerald-500/50"
              >
                <Phone className="h-4 w-4 text-emerald-500" />
                <span>{t.callCta}</span>
              </a>

              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-indigo-400 dark:border-border-dark dark:bg-obsidian dark:text-slate-200 dark:hover:border-indigo-500/50"
              >
                <FolderGit2 className="h-4 w-4 text-indigo-500" />
                <span>{t.githubCta}</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-60" />
              </a>

              {hasLinkedin && (
                <a
                  href={PROFILE.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-indigo-400 dark:border-border-dark dark:bg-obsidian dark:text-slate-200 dark:hover:border-indigo-500/50"
                >
                  <span>{t.linkedinCta}</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 pt-6 text-xs text-slate-500 dark:border-border-dark sm:flex-row">
          <p>{t.footerNote}</p>
          <p className="font-mono">© 2026 {PROFILE.name}</p>
        </div>
      </div>
    </footer>
  );
}
