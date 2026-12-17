import { useState } from 'react';
import { FolderGit2, ImageOff, Monitor, Smartphone } from 'lucide-react';
import { Language, ProjectImage as ProjectImageType } from '../types/portfolio';

interface ProjectImageProps {
  image: ProjectImageType;
  lang: Language;
  frameOverride?: 'desktop' | 'mobile';
  compact?: boolean;
  highlighted?: boolean;
  onClick?: () => void;
}

/**
 * Renders a real project screenshot inside a full-bleed Desktop Browser or balanced Mobile Phone frame.
 * - Card (`compact`): full card width with aspect-video + object-cover object-top to always preserve header/hero.
 * - Modal (`!compact`): desktop spans full width with max-h-[65vh] object-contain; mobile sits in max-w-[300px] sm:max-w-[320px] frame.
 */
export function ProjectImage({
  image,
  lang,
  frameOverride,
  compact = false,
  highlighted = false,
  onClick,
}: ProjectImageProps) {
  const [failed, setFailed] = useState(false);
  const frame = frameOverride ?? image.frame;

  if (failed) {
    return (
      <div className="flex h-48 w-full flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-100/70 p-4 text-center dark:border-border-dark dark:bg-obsidian/60">
        <ImageOff className="mb-2 h-5 w-5 text-slate-400" />
        <p className="font-mono text-xs text-slate-500">{image.src}</p>
      </div>
    );
  }

  if (frame === 'mobile') {
    return (
      <div
        onClick={onClick}
        className={`mx-auto flex w-full flex-col items-center ${onClick ? 'cursor-zoom-in' : ''}`}
      >
        <div
          className={`relative w-full overflow-hidden rounded-[1.75rem] border-[4px] bg-slate-950 shadow-xl transition-all ${
            highlighted
              ? 'border-indigo-500 ring-2 ring-indigo-500/30'
              : 'border-slate-800 dark:border-slate-700'
          } ${compact ? 'max-w-[210px]' : 'max-w-[300px] sm:max-w-[320px]'}`}
        >
          {/* Phone Notch */}
          <div className="mx-auto my-1.5 h-1.5 w-12 rounded-full bg-slate-700" />
          <img
            src={image.src}
            alt={image.alt[lang]}
            onError={() => setFailed(true)}
            loading="lazy"
            className={`w-full object-cover object-top ${compact ? 'max-h-72' : 'h-auto max-h-[60vh]'}`}
          />
        </div>
        {!compact && (
          <div className="mt-2.5 flex flex-col items-center gap-1 text-center">
            <p className="flex items-center gap-1.5 font-mono text-[11px] text-slate-600 dark:text-slate-300">
              <Smartphone className="h-3 w-3 shrink-0 text-indigo-500" />
              <span>{image.caption[lang]}</span>
            </p>
            {image.repoLabel && (
              <span className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:border-border-dark dark:bg-surface dark:text-slate-400">
                <FolderGit2 className="h-2.5 w-2.5 text-indigo-500" />
                {image.repoLabel}
              </span>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div onClick={onClick} className={`w-full ${onClick ? 'cursor-zoom-in' : ''}`}>
      <div className="w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-950 shadow-lg dark:border-border-dark">
        {/* Minimal Browser Chrome Bar */}
        <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/95 px-3 py-1.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-500/80" />
            <span className="h-2 w-2 rounded-full bg-amber-400/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-500/80" />
          </div>
          <span className="truncate px-2 font-mono text-[10px] text-slate-400">
            {image.alt[lang]}
          </span>
          <Monitor className="h-3 w-3 shrink-0 text-slate-500" />
        </div>

        {compact ? (
          <div className="aspect-video w-full overflow-hidden bg-slate-950">
            <img
              src={image.src}
              alt={image.alt[lang]}
              onError={() => setFailed(true)}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
        ) : (
          <div className="w-full bg-slate-950">
            <img
              src={image.src}
              alt={image.alt[lang]}
              onError={() => setFailed(true)}
              loading="lazy"
              className="h-auto max-h-[65vh] w-full object-contain"
            />
          </div>
        )}
      </div>

      {!compact && (
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2 text-center">
          <p className="font-mono text-[11px] text-slate-600 dark:text-slate-300">
            {image.caption[lang]}
          </p>
          {image.repoLabel && (
            <span className="inline-flex items-center gap-1 rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] text-slate-600 dark:border-border-dark dark:bg-surface dark:text-slate-400">
              <FolderGit2 className="h-2.5 w-2.5 text-indigo-500" />
              {image.repoLabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
