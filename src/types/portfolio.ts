export type SkillCategoryKey =
  | "frontend"
  | "backend"
  | "databases"
  | "languages"
  | "tools";

export interface SkillItem {
  name: string;
  level: string;
  isCoreResume?: boolean;
}

export interface SkillCategory {
  id: SkillCategoryKey;
  title: string;
  subtitle: string;
  accent: "cyan" | "indigo" | "emerald" | "amber" | "sky";
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  designation: string;
  duration: string;
  location: string;
  type: string;
  isPlaceholder?: boolean;
  responsibilities: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  technologies: string[];
  image: string;
  githubUrl: string;
  demoUrl?: string;
  category: string;
  featured?: boolean;
  isEditableSample?: boolean;
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  year: string;
  grade: string;
  highlights?: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  credentialNote: string;
}

export interface PortfolioData {
  personal: {
    name: string;
    shortName: string;
    initials: string;
    title: string;
    roles: string[];
    availability: string;
    location: string;
    email: string;
    phone: string;
    avatar: string;
    summary: string;
    about: {
      introduction: string;
      background: string;
      interests: string;
      approach: string;
      softSkills: string[];
      stats: {
        label: string;
        value: string;
        detail: string;
      }[];
    };
    social: {
      github: string;
      linkedin: string;
      email: string;
    };
  };
  skillCategories: SkillCategory[];
  experiences: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  contact: {
    heading: string;
    subheading: string;
    closingMessage: string;
  };
}
