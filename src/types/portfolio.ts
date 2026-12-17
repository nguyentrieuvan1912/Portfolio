export type Language = 'vi' | 'en';
export type Theme = 'dark' | 'light';

export interface LocalizedText {
  vi: string;
  en: string;
}

export type ProjectCategory = 'all' | 'mobile' | 'fullstack' | 'ai' | 'uiux';

export type ProjectStatusType = 'live' | 'ondemand' | 'nda' | 'completed';

export interface ProjectLink {
  id: string;
  label: LocalizedText;
  url: string;
  kind: 'demo' | 'github' | 'apk' | 'figma' | 'video' | 'external';
  primary?: boolean;
}

export interface ProjectImage {
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  frame: 'desktop' | 'mobile';
  repoLabel?: string;
}

export type DiagramId = 'voice-ai' | 'vector-rag' | 'kotlin-bridge';

export interface ProjectItem {
  id: string;
  slug: string;
  featured?: boolean;
  categories: Exclude<ProjectCategory, 'all'>[];
  title: LocalizedText;
  subtitle: LocalizedText;
  period: string;
  teamSize: LocalizedText;
  role: LocalizedText;
  status: {
    type: ProjectStatusType;
    label: LocalizedText;
    tooltip?: LocalizedText;
  };
  tags: string[];
  summary: {
    problem: LocalizedText;
    role: LocalizedText;
    outcome: LocalizedText;
  };
  description: LocalizedText;
  highlights: LocalizedText[];
  ownership?: LocalizedText;
  technicalDecisions?: LocalizedText[];
  links: ProjectLink[];
  images: ProjectImage[];
  diagramId?: DiagramId;
}

export interface MiniProject {
  id: string;
  title: LocalizedText;
  tag: string;
  featured?: boolean;
  summary: LocalizedText;
  problemAndFix?: LocalizedText;
  techStack: string[];
  diagramId?: DiagramId;
  images: ProjectImage[];
}

export interface ExperienceItem {
  id: string;
  company: LocalizedText;
  role: LocalizedText;
  period: string;
  durationNote: LocalizedText;
  badge: LocalizedText;
  ndaNotice: LocalizedText;
  tags: string[];
  highlights: LocalizedText[];
  honestNote: LocalizedText;
  miniProjects: MiniProject[];
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  iconName: 'smartphone' | 'layout' | 'server' | 'cpu' | 'database';
  accent: string;
  skills: {
    name: string;
    filterKeyword?: string;
    note?: LocalizedText;
  }[];
}

export interface UiUxShowcaseItem {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  category: LocalizedText;
  specs: string[];
  image?: ProjectImage;
}

/**
 * Helper: returns true only when a URL is filled in (not empty and not a [TODO_...] placeholder).
 */
export function isValidUrl(url?: string | null): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('[TODO_') && trimmed.endsWith(']')) return false;
  return true;
}
