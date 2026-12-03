export type Lang = "fr" | "en";
export type Theme = "dark" | "light";
export type DomainKey = "data" | "ai" | "dev";
export type ProjectFilter = "all" | DomainKey;
export type RoutePath = "/" | "/projects" | "/experience" | "/skills" | "/cv" | "/contact";

export interface LocalizedText {
  fr: string;
  en: string;
}

export interface ProjectItem {
  id: number;
  title: LocalizedText;
  date: LocalizedText;
  tags: DomainKey[];
  featured?: boolean;
  highlight?: LocalizedText;
  image?: string;
  github?: string;
  link?: { url: string; label: LocalizedText };
  description: LocalizedText;
  tech: string[];
}

export interface ApiProject {
  id: number;
  title: string;
  date: string;
  tags: string[];
  description: string;
  tech: string[];
}

export interface ExperienceItem {
  id: number;
  title: LocalizedText;
  company: string;
  companySubtitle?: LocalizedText;
  logo?: string;
  location: LocalizedText;
  date: LocalizedText;
  domain: DomainKey;
  highlights: { fr: string[]; en: string[] };
  tech: string[];
}

export interface ApiExperience {
  id: number;
  title: string;
  company: string;
  date: string;
  description: string;
  tech: string[];
}

export interface SkillGroup {
  id: string;
  domain: DomainKey;
  title: LocalizedText;
  subtitle: LocalizedText;
  items: string[];
}

export interface CvProfile {
  domain: DomainKey;
  badge: LocalizedText;
  title: LocalizedText;
  headline: LocalizedText;
  summary: LocalizedText;
  targetRoles: { fr: string[]; en: string[] };
  keySkills: { label: LocalizedText; items: string }[];
  featuredProjects: { name: string; detail: LocalizedText; tech: string }[];
  experience: { role: LocalizedText; org: string; period: LocalizedText; bullets: { fr: string[]; en: string[] } }[];
  certifications: string[];
  files: Record<Lang, { path: string; filename: string }>;
}
