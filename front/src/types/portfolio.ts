export interface Profile {
  _id?: string;
  name: string;
  greeting?: string;
  roles?: string[];
  headline?: string;
  description?: string;
  profileImage?: string;
  resumeUrl?: string;
  ctaPrimaryText?: string;
  ctaPrimaryLink?: string;
  ctaSecondaryText?: string;
  ctaSecondaryLink?: string;
  heroTags?: string[];
}

export interface AboutHighlight {
  label: string;
  value: string;
}

export interface AboutItem {
  _id?: string;
  title?: string;
  subtitle?: string;
  paragraphs?: string[];
  highlights?: AboutHighlight[];
  image?: string;
  displayOrder?: number;
  isEnabled?: boolean;
}

export interface Skill {
  _id?: string;
  name: string;
  category?: string;
  proficiencyLevel?: string;
  icon?: string;
  displayOrder?: number;
  isEnabled?: boolean;
}

export interface Experience {
  _id?: string;
  role: string;
  company?: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
  highlights?: string[];
  technologies?: string[];
  displayOrder?: number;
  isEnabled?: boolean;
}

export interface Project {
  _id?: string;
  name: string;
  description?: string;
  technologies?: string[];
  image?: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  category?: string;
  featured?: boolean;
  displayOrder?: number;
  isEnabled?: boolean;
}

export interface Education {
  _id?: string;
  institution: string;
  degree?: string;
  field?: string;
  startDate?: string;
  endDate?: string;
  description?: string;
  grade?: string;
  displayOrder?: number;
  isEnabled?: boolean;
}

export interface Achievement {
  _id?: string;
  title: string;
  description?: string;
  issuer?: string;
  date?: string;
  url?: string;
  displayOrder?: number;
  isEnabled?: boolean;
}

export interface SocialLink {
  _id?: string;
  platform: string;
  label?: string;
  url: string;
  icon?: string;
  displayOrder?: number;
  isEnabled?: boolean;
}

export interface ContactInformation {
  _id?: string;
  email?: string;
  phone?: string;
  location?: string;
  headline?: string;
  subtext?: string;
  availability?: string;
  isEnabled?: boolean;
}

export interface SectionSetting {
  _id?: string;
  key: string;
  label: string;
  path?: string;
  enabled?: boolean;
  displayOrder?: number;
}

export interface CustomPage {
  _id?: string;
  title: string;
  slug: string;
  path: string;
  navLabel?: string;
  sectionLabel?: string;
  heading?: string;
  accent?: string;
  subheading?: string;
  template?: 'circular' | 'cards';
  enabled?: boolean;
  displayOrder?: number;
}

export interface CustomPageItem {
  _id?: string;
  page?: string;
  pagePath?: string;
  title: string;
  subtitle?: string;
  description?: string;
  meta?: string[];
  footer?: string;
  image?: string;
  link?: string;
  displayOrder?: number;
  isEnabled?: boolean;
}

export interface PortfolioData {
  profile: Profile | null;
  about: AboutItem[];
  skills: Skill[];
  experience: Experience[];
  projects: Project[];
  education: Education[];
  achievements: Achievement[];
  socialLinks: SocialLink[];
  contact: ContactInformation | null;
  sections: SectionSetting[];
  customPages?: CustomPage[];
  customPageItems?: CustomPageItem[];
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
}
