export type Industry =
  | "technology"
  | "finance"
  | "healthcare"
  | "retail"
  | "manufacturing"
  | "consulting"
  | "education"
  | "other";

export type CompanySize = "1-10" | "11-50" | "51-200" | "201-1000" | "1000+";

export type Goal =
  | "cost_reduction"
  | "revenue_growth"
  | "operational_efficiency"
  | "risk_management"
  | "digital_transformation";

export interface Firm {
  id: string;
  name: string;
  industry: Industry;
  size: CompanySize;
  goals: Goal[];
  createdAt: string;
  updatedAt: string;
}

export interface FirmMetrics {
  overallScore: number;
  trend: "up" | "down" | "stable";
  trendPercent: number;
  reportCount: number;
  lastReportDate: string;
  kpis: KPI[];
}

export interface KPI {
  label: string;
  value: string | number;
  unit?: string;
  change?: number;
  status: "good" | "warning" | "critical";
}

export interface CreateFirmPayload {
  name: string;
  industry: Industry;
  size: CompanySize;
  goals: Goal[];
}
