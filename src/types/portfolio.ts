export type ThemeMode = "day" | "night";

export type DeskObjectId =
  | "laptop"
  | "calendar"
  | "photoFrame"
  | "notebook"
  | "bookshelf"
  | "contact";

export type AmbientSoundMode = "off" | "lofi" | "rain";

export type ProjectCategory =
  | "all"
  | "fullstack"
  | "ai"
  | "cloud"
  | "data"
  | "iot";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  metric: string;
  highlightBadge?: string;
  summary: string;
  bullets: string[];
  tags: string[];
  image?: string;
  githubUrl?: string;
  secondaryRepoUrl?: string;
  secondaryRepoLabel?: string;
  linkedinUrl?: string;
  liveUrl?: string;
}

export interface EducationItem {
  id: string;
  yearLabel: string;
  monthLabel: string;
  circledDay: string;
  degree: string;
  institution: string;
  level: string;
  gpa?: string;
  period: string;
  statusBadge: string;
  summary: string;
  coursework: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  tag: string;
  detail: string;
  color: "amber" | "sage";
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  summary: string;
  bullets: string[];
  tech: string[];
  linkedinUrl?: string;
}

export interface PolaroidCard {
  id: string;
  variant: "portrait" | "linux" | "hackathon";
  caption: string;
  dateLabel: string;
  backTitle: string;
  backText: string;
  tags: string[];
}

export interface BookshelfSkill {
  name: string;
  level: string;
  filterKeyword: string;
}

export interface BookshelfCategory {
  id: string;
  spineTitle: string;
  category: string;
  spineColor: string;
  accentColor: string;
  description: string;
  skills: BookshelfSkill[];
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
    role: string;
    location: string;
    timezone: string;
    githubHandle: string;
    portraitPath: string;
    resumePath: string;
    resumeFileName: string;
    summary: string;
    bioParagraphs: string[];
    values: string[];
    quickFacts: { label: string; value: string }[];
  };
  polaroids: PolaroidCard[];
  projects: ProjectItem[];
  education: EducationItem[];
  achievements: AchievementItem[];
  experience: ExperienceItem[];
  bookshelf: BookshelfCategory[];
  contact: {
    email: string;
    phone: string;
    location: string;
    formspreeEndpoint: string;
    note: string;
    socials: SocialLink[];
  };
}
