export interface Article {
  id: string;
  title: string;
  url: string;
  source: string;
  summary: string | null;
  published_at: string;
  relevance_score: number | null;
  category: string | null;
  created_at: string;
}

export interface RawArticle {
  title: string;
  url: string;
  source: string;
  summary: string | null;
  published_at: string;
}

export interface RankedResult {
  id: string;
  relevance_score: number;
  category: string;
}
