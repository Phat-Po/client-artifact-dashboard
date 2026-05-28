export interface Metric {
  tam: string;
  cagr: string;
  competitors: string;
  time_to_market: string;
}

export interface Insight {
  rank: number;
  title: string;
  description: string;
  implication: string;
  confidence: number;
}

export interface Synthesis {
  summary: string;
  recommended_frame: string;
  beachhead_segment: string;
  timeline_months: string;
}

export interface Frame {
  id: string;
  name: string;
  subtitle: string;
  recommended: boolean;
  target: string;
  price_range: string;
  channel: string;
  differentiation: string;
  risk: string;
  capital: string;
  brand_fit: number;
}

export interface ComparisonRow {
  dimension: string;
  a: string;
  b: string;
  c: string;
}

export interface Competitor {
  name: string;
  category: string;
  hq: string;
  founded: string;
  description: string;
  revenue_est: string | null;
  type: "direct" | "substitute";
}

export interface CaseStudy {
  name: string;
  relevance: string;
  description: string;
}

export interface BeachheadSegment {
  name: string;
  size: string;
  fit: string;
  priority: string;
  hypothesis: string;
  value: number;
  fit_score: number;
}

export interface DashboardData {
  brand: string;
  target_market: string;
  date: string;
  status: string;
  metrics: Metric;
  insights: Insight[];
  synthesis: Synthesis;
  frames: Frame[];
  comparison: ComparisonRow[];
  competitors: Competitor[];
  case_studies: CaseStudy[];
  beachhead_segments: BeachheadSegment[];
}

export type Tab = "snapshot" | "entry-map" | "comparison" | "competitors" | "beachhead";
export type Theme = "amber" | "olive" | "graphite" | "terminal";
