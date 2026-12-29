export type CaseStudyFeature = {
  title: string;
  description: string;
};

export type CaseStudyImplementation = {
  title: string;
  description: string;
};

export type CaseStudyProject = {
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  live: string;
  github: string;

  overview?: string;
  purpose?: string;
  features?: CaseStudyFeature[];
  implementation?: CaseStudyImplementation[];
  engineeringHighlights?: string[];
  status?: string;
};
