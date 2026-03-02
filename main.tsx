export interface Project {
  title: string;
  problem: string;
  whyItMatters: string;
  approach: string;
  techStack: string[];
  results: string;
  architecture?: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  bullets: string[];
}

export interface PortfolioData {
  hero: {
    headline: string;
    subheadline: string;
    cta: string;
  };
  about: {
    summary: string;
    strengths: string[];
    techStack: string[];
  };
  projects: Project[];
  experience: Experience[];
  skills: {
    analytical: string[];
    creative: string[];
    tools: string[];
  };
  achievements: string[];
  seoBio: string;
  suggestions: string[];
}
