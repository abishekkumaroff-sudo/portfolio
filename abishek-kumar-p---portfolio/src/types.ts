export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  details: string[];
  tech: string[];
  category: 'mobile' | 'web' | 'hardware' | 'db';
  role: string;
  date: string;
  demoUrl?: string;
  githubUrl?: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  grade: string;
  iconName: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  techUsed?: string[];
}

export interface SkillGroup {
  category: string;
  skills: { name: string; level: number; icon: string }[];
}

export interface Service {
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface Certificate {
  title: string;
  issuer: string;
  year: string;
  credentialUrl?: string;
}

export interface Achievement {
  title: string;
  description: string;
  icon: string;
  year: string;
}
