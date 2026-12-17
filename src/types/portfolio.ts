export type SectionId = "about" | "projects" | "education" | "skills" | "contact";

export type ProjectCategory = "all" | "ai" | "data" | "iot" | "systems";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  featured: boolean;
  metric: string;
  summary: string;
  details: string;
  tags: string[];
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  statusBadge: string;
  graduationDate?: string;
  summary: string;
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface PortfolioConfig {
  profile: {
    name: string;
    shortMark: string;
    roleHeadline: string;
    availability: string;
    location: string;
    timezone: string;
    languages: string[];
    portraitPath: string;
    resumePath: string;
    resumeFileName: string;
    bioParagraphs: string[];
    quickFacts: { label: string; value: string }[];
  };
  calendarBadge: {
    month: string;
    year: string;
    highlightDay: string;
    caption: string;
  };
  projects: ProjectItem[];
  education: EducationItem[];
  skillGroups: SkillGroup[];
  contact: {
    email: string;
    formspreeEndpoint: string;
    note: string;
    socials: SocialLink[];
  };
}
