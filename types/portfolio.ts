export type ProjectStatus =
  | "completed"
  | "in-development"
  | "prototype"
  | "research-concept";

export type ProjectType =
  | "financial-administration"
  | "educational-technology"
  | "assessment-automation"
  | "school-application"
  | "research-concept";

export interface ProjectMedia {
  src: string;
  alt: string;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  summary: string;
  detailedDescription?: string;
  category: string;
  tags: string[];
  projectType?: ProjectType;
  technologies?: string[];
  status?: ProjectStatus;
  featured: boolean;
  featuredOrder?: number;
  problemStatement?: string;
  solution?: string;
  contribution?: string;
  architecture?: string;
  outcomes?: string[];
  evidence?: string[];
  repositoryFindings?: string[];
  ownerConfirmedCapabilities?: string[];
  ownerConfirmedFutureScope?: string[];
  implementationNote?: string;
  media: ProjectMedia[];
  githubUrl?: string;
  liveDemoUrl?: string;
  externalCaseStudyUrl?: string;
}

export type SocialPlatform = "github" | "linkedin";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}

export interface ProfessionalProfile {
  name: string;
  headline: string;
  heroSummary: string;
  biography: string[];
  focusAreas: string[];
  contact: {
    email: string;
    location: string;
  };
  socialLinks: SocialLink[];
}

export interface Employment {
  id: number;
  title: string;
  company: string;
  period: string;
  description?: string[];
  technologies?: string[];
}

export interface Education {
  id: string;
  qualification: string;
  institution?: string;
  period?: string;
  description?: string;
  area?: string;
}

export interface Credential {
  id: string;
  name: string;
  issuer: string;
  date?: string;
  credentialUrl?: string;
  kind: "certification" | "fellowship";
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface Technology {
  name: string;
  category: string;
}

export interface CreativeExperience {
  id: string;
  title: string;
  role?: string;
  period?: string;
  description?: string;
  evidenceUrl?: string;
}

export type MusicWorkKind = "composition" | "arrangement";

export interface MusicWork {
  id: string;
  title: string;
  kind: MusicWorkKind;
  description?: string;
}

export type MusicEvidenceKind = "audio" | "video" | "sheet-music";

export interface MusicEvidence {
  id: string;
  title: string;
  kind: MusicEvidenceKind;
  url: string;
}

export interface MusicPortfolioContent {
  leadershipExperience: CreativeExperience[];
  instrumentalInstruction: CreativeExperience[];
  education: Education[];
  instruments: string[];
  theoryTopics: string[];
  works: MusicWork[];
  software: string[];
  evidence: MusicEvidence[];
}