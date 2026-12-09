export type AvatarMode = 'avatar' | 'photo';

export type ProjectCategory =
  | 'All'
  | 'Full-Stack'
  | 'Frontend'
  | 'Enterprise Tools';

export interface SocialLink {
  id: 'github' | 'linkedin' | 'email' | 'portfolio';
  label: string;
  href: string;
  displayValue: string;
  external: boolean;
}

export interface ProfileData {
  name: string;
  headline: string;
  location: string;
  summary: string;
  avatarAsset: string;
  photoAsset: string;
  socials: SocialLink[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export interface TechCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  tags: ProjectCategory[];
  description: string;
  techStack: string[];
  previewImage: string;
  liveDemoUrl: string | null;
  sourceUrl: string;
}
