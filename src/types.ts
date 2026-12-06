export type Publication = {
  id: string;
  year: number;
  date: string;
  title: string;
  authors: string[];
  journal: string;
  volume?: string;
  issue?: string;
  pages?: string;
  issn?: string;
  doi?: string;
  url: string;
  linkLabel: string;
  summary: string;
  methodology: string[];
  findings: string;
  areas: string[];
};

export type ResearchInterest = {
  id: string;
  title: string;
  description: string;
  context: string;
  relatedPublicationIds: string[];
  relatedTopic?: string;
};

export type TeachingArea = {
  title: string;
  description: string;
  basis: string;
};

export type LearningCategory = {
  title: string;
  description: string;
  status: string;
};

export type Book = {
  title: string;
  subtitle?: string;
  authors: string[];
  publisher?: string;
  isbn?: string;
  cover: string;
  coverAlt: string;
  description: string;
  source: string;
  status: string;
  pendingDetails: string[];
  earlierTitle?: string;
  earlierNote?: string;
};
