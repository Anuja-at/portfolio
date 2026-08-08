export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location?: string;
  period: string;
  score: string;
  details: string;
  highlights: string[];
}

export interface SkillCategory {
  category: string;
  skills: {
    name: string;
    level: number; // 0 to 100
    description: string;
    icon?: string;
  }[];
}

export interface CodeSnippet {
  id: string;
  language: 'c' | 'python';
  title: string;
  description: string;
  code: string;
  output: string;
  timeComplexity: string;
  spaceComplexity: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  features: string[];
  cOrPythonSnippet?: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  highlightStats?: { label: string; value: string }[];
}

export interface PersonalDetails {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  address: string;
  linkedin: string;
  dateOfBirth: string;
  nationality: string;
  place: string;
  objective: string;
  languages: string[];
  interests: string[];
  activities: string[];
  reference: {
    name: string;
    title: string;
    organization: string;
    email: string;
  };
}
