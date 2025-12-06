export interface Certification {
  id: string;
  title: string;
  provider: string;
  description: string;
  url?: string;
  difficulty?: string; // e.g., 'Beginner', 'Intermediate', 'Advanced'
  costType?: string;   // e.g., 'Free', 'Freemium', 'Paid Exam'
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface SearchResult {
  certifications: Certification[];
  rawText: string;
  sources: GroundingSource[];
}

export interface SearchState {
  status: 'idle' | 'loading' | 'success' | 'error';
  query: string;
  data: SearchResult | null;
  error?: string;
}