export interface Project {
  slug: string;
  number: string;
  name: string;
  tagline: string;
  status: string;
  tech: string[];
  meta: { role: string; year: string; platform: string };
  sections: ProjectSection[];
}

export interface ProjectSection {
  id: string;
  badge?: string;
  heading: string;
  body: string;
  pullQuote?: string;
  stackChips?: string[];
  actionLinks?: { label: string; url: string }[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  description: string;
}

export interface SkillCategory {
  title: string;
  skills: { name: string; primary?: boolean }[];
}

export interface PersonalInfo {
  bio: string[];
  location: string;
  education: { title: string; institution: string; period: string }[];
  birthYear: number;
  languages: string[];
  status: string;
  email: string;
  github: string;
  linkedin: string;
  instagram: string;
  discord: string;
}
