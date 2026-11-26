import type { EducationItem, Experience, Locale, SkillGroup } from './portfolio';

export interface ResumeProject {
  slug: string;
  title: string;
  kind: string;
  url?: string;
  description: string;
  problem: string;
  solution: string;
  technologies: string[];
}

export interface ResumeLabels {
  summary: string;
  skills: string;
  experience: string;
  projects: string;
  education: string;
  courses: string;
  languages: string;
  problem: string;
  solution: string;
  technologies: string;
  present: string;
  backToPortfolio: string;
  printDocument: string;
  preparing: string;
  printError: string;
  documentHint: string;
}

export interface ResumePersonalInformation {
  fullName: string;
  role: string;
  location: string;
  email: string;
  linkedin: string;
  portfolio: string;
  phone?: string;
  github?: string;
}

export interface ResumeData {
  locale: Locale;
  fileName: string;
  personal: ResumePersonalInformation;
  summary: string;
  skills: SkillGroup[];
  experience: Experience[];
  projects: ResumeProject[];
  education: EducationItem[];
  courses: EducationItem[];
  languages: EducationItem[];
  labels: ResumeLabels;
  export: {
    label: string;
    preparing: string;
    error: string;
  };
}
