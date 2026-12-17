export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  image: string;
  status?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: string[];
  icon: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  responsibilities: string[];
  technologies: string[];
  project?: string;
}

export interface Education {
  id: string;
  degree: string;
  school: string;
  duration: string;
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Certification {
  id: string;
  title: string;
}
