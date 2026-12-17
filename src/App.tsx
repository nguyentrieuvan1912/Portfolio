import { useEffect, useState } from 'react';
import { CommandPalette } from './components/CommandPalette';
import { ContactFooter } from './components/ContactFooter';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { UiUxSection } from './components/UiUxSection';
import { PROJECTS } from './data/projects';
import { Language, ProjectCategory, ProjectItem, Theme } from './types/portfolio';

export function App() {
  const [lang, setLang] = useState<Language>('vi');
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [skillFilter, setSkillFilter] = useState<string | null>(null);
  const [expHighlight, setExpHighlight] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectProjectById = (projectId: string) => {
    if (projectId === 'alphalogy') {
      scrollToSection('experience');
      return;
    }
    const found = PROJECTS.find((p) => p.id === projectId);
    if (found) {
      setSelectedProject(found);
    }
  };

  const handleSelectSkillFilter = (keyword: string) => {
    const kw = keyword.toLowerCase();
    const hasProjectMatch = PROJECTS.some((project) => {
      const haystack = [
        ...project.tags,
        project.title[lang],
        project.subtitle[lang],
        project.description[lang],
        ...project.highlights.map((h) => h[lang]),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(kw);
    });

    if (hasProjectMatch) {
      setCategory('all');
      setExpHighlight(null);
      setSkillFilter((prev) => (prev === keyword ? null : keyword));
      scrollToSection('projects');
    } else {
      setSkillFilter(null);
      setExpHighlight((prev) => (prev === keyword ? null : keyword));
      scrollToSection('experience');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-obsidian dark:text-slate-100">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'vi' ? 'en' : 'vi'))}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main>
        <HeroSection lang={lang} onSelectPillarProject={handleSelectProjectById} />

        <ProjectsSection
          lang={lang}
          category={category}
          onChangeCategory={setCategory}
          skillFilter={skillFilter}
          onClearSkillFilter={() => setSkillFilter(null)}
          onSelectProject={setSelectedProject}
        />

        <ExperienceSection lang={lang} highlightedSkill={expHighlight} />

        <UiUxSection lang={lang} onOpenProject={handleSelectProjectById} />

        <SkillsSection
          lang={lang}
          activeSkill={skillFilter ?? expHighlight}
          onSelectSkill={handleSelectSkillFilter}
        />
      </main>

      <ContactFooter lang={lang} />

      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        lang={lang}
        theme={theme}
        onToggleLang={() => setLang((l) => (l === 'vi' ? 'en' : 'vi'))}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onSelectProject={handleSelectProjectById}
        onSelectSkill={(kw) => handleSelectSkillFilter(kw)}
        onScrollToExperience={() => scrollToSection('experience')}
      />
    </div>
  );
}

export default App;
