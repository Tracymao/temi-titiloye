export type Project = {
  slug: string;
  title: string;
  featured: boolean;
  summary: string;
  image: string;

  type:
    | "Professional Experience"
    | "Portfolio Project"
    | "Concept Demonstration";
    
  technologies: string[];

  challenge: string;
  approach: string;
  features: string[];
  results: string[];
  lessons: string;

  github?: string;
  live?: string;
};