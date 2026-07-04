import { USE_MOCK } from "@/lib/mock-flag";
import { mockReportsHandlers } from "@/mock/handlers";
import type { Report, ReportDetail, CreateReportPayload } from "@/types/report";
import apiClient from "./api-client";

export async function listReports(): Promise<Report[]> {
  if (USE_MOCK) return mockReportsHandlers.list();
  return apiClient.get("/reports");
}

export async function getReport(id: string): Promise<Report> {
  if (USE_MOCK) return mockReportsHandlers.get(id);
  return apiClient.get(`/reports/${id}`);
}

export async function getReportDetail(id: string): Promise<ReportDetail | null> {
  if (USE_MOCK) return mockReportsHandlers.getDetail(id);
  return apiClient.get(`/reports/${id}/detail`);
}

export async function createReport(payload: CreateReportPayload): Promise<Report> {
  if (USE_MOCK) return mockReportsHandlers.create(payload);
  return apiClient.post("/reports", payload);
}
