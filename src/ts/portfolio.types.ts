export interface SocialLinks {
  github: string;
  instagram?: string;
  linkedin?: string;
  website?: string;
  email?: string;
}

export interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
  repoUrl: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface PortfolioConfig {
  name: string;
  handle: string;
  role: string;
  location: string;
  bio: string;
  availability: string;
  githubUsername: string;
  socials: SocialLinks;
  skills: SkillGroup[];
  projects: ProjectItem[];
}
