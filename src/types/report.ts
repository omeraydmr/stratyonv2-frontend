export type ReportStatus = "pending" | "in_progress" | "completed" | "failed";

export type FindingSeverity = "positive" | "warning" | "critical";
export type RecommendationPriority = "high" | "medium" | "low";

export interface Finding {
  id: string;
  severity: FindingSeverity;
  title: string;
  detail: string;
}

export interface Recommendation {
  id: string;
  priority: RecommendationPriority;
  title: string;
  detail: string;
  effort: string;
  impact: string;
}

export interface ReportDetail {
  findings: Finding[];
  recommendations: Recommendation[];
}

export interface Report {
  id: string;
  firmId: string;
  title: string;
  status: ReportStatus;
  createdAt: string;
  completedAt?: string;
  summary?: string;
  score?: number;
  tags: string[];
}

export interface CreateReportPayload {
  title: string;
  tags?: string[];
}
