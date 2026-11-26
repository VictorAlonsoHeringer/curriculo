export type Locale = 'pt' | 'en';

export interface NavigationItem {
  label: string;
  href: string;
}

/** Status is drawn in the product mark (solid / outline / hatched) and always written out too. */
export type ProjectStatus = 'live' | 'development' | 'academic';

/** featured: full case passage · client: compact row · academic: low-emphasis row. */
export type ProjectTier = 'featured' | 'client' | 'academic';

/** Mark names map to modular 3×3 glyphs in ProductMark.astro. */
export type MarkName = 'hestia' | 'chronos' | 'las' | 'nexus' | 'client';

export interface ProjectDetail {
  label: string;
  text: string;
}

export interface Project {
  slug: string;
  title: string;
  tier: ProjectTier;
  mark: MarkName;
  status: ProjectStatus;
  statusLabel: string;
  kind: string;
  summary: string;
  /** Featured cases only: the face of the case. */
  problem?: string;
  outcome?: string;
  /** Featured cases only: the collapsed back of the case. */
  details?: ProjectDetail[];
  technologies: string[];
  url?: string;
  /** Short line used in the hero proof band. */
  proof?: string;
  /** Slug of a product this work integrates with; drawn as overlapping marks. */
  integratesWith?: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

export interface SkillGroup {
  title: string;
  description: string;
  skills: string[];
}

export type EducationCategory = 'degree' | 'course' | 'language';

export interface EducationItem {
  title: string;
  institution: string;
  period: string;
  description: string;
  category: EducationCategory;
}

export interface PortfolioContent {
  locale: Locale;
  languageLabel: string;
  alternateLanguageLabel: string;
  meta: {
    title: string;
    description: string;
  };
  navigation: NavigationItem[];
  hero: {
    role: string;
    focus: string;
    value: string;
    stack: string[];
    stackLabel: string;
    availability: string;
    location: string;
    projectsCta: string;
    proofTitle: string;
    portraitAlt: string;
  };
  projects: {
    title: string;
    description: string;
    problemLabel: string;
    outcomeLabel: string;
    detailsLabel: string;
    stackLabel: string;
    visitLabel: string;
    privateLabel: string;
    screenshotAlt: string;
    clientsTitle: string;
    academicTitle: string;
    integrationLabel: string;
    items: Project[];
  };
  experience: {
    title: string;
    items: Experience[];
  };
  education: {
    title: string;
    items: EducationItem[];
  };
  contact: {
    title: string;
    description: string;
    emailAction: string;
    copyAction: string;
    copied: string;
    copyFailed: string;
  };
  ui: {
    menu: string;
    theme: string;
    command: string;
    commandShort: string;
    commandPlaceholder: string;
    noResults: string;
    navigate: string;
    appearance: string;
    language: string;
    externalProfile: string;
    skipToContent: string;
    primaryNavigation: string;
    socialLinks: string;
    home: string;
    footer: string;
  };
}
