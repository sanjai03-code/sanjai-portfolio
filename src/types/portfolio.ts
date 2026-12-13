export type ProjectCategory = 'all' | 'fullstack' | 'systems';

export type ProjectVisualVariant =
  | 'fintrust'
  | 'shareshelf'
  | 'barricade'
  | 'smartstick'
  | 'taskmanager'
  | 'tasktracker'
  | 'reminder';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  year?: string;
  category: Exclude<ProjectCategory, 'all'>;
  summary: string;
  editorialNote: string;
  technologies: string[];
  highlights: string[];
  visualVariant: ProjectVisualVariant;
  repoUrl?: string;
  liveUrl?: string;
  sourceNote: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  skills: string[];
  relatedProjectIds: string[];
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  period: string;
  type: string;
  description: string;
  technologies: string[];
  highlights: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  shortName: string;
  degree: string;
  timeline: string;
  metrics?: string[];
  details: string;
}

