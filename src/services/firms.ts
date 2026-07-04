import { USE_MOCK } from "@/lib/mock-flag";
import { mockFirms } from "@/mock/handlers";
import type { Firm, FirmMetrics, CreateFirmPayload } from "@/types/firm";
import apiClient from "./api-client";

export async function getFirm(): Promise<Firm> {
  if (USE_MOCK) return mockFirms.getFirm();
  return apiClient.get("/firms/me");
}

export async function getFirmMetrics(): Promise<FirmMetrics> {
  if (USE_MOCK) return mockFirms.getMetrics();
  return apiClient.get("/firms/me/metrics");
}

export async function createFirm(payload: CreateFirmPayload): Promise<Firm> {
  if (USE_MOCK) return mockFirms.createFirm(payload);
  return apiClient.post("/firms", payload);
}

export async function updateFirm(payload: Partial<CreateFirmPayload>): Promise<Firm> {
  if (USE_MOCK) return mockFirms.updateFirm(payload);
  return apiClient.patch("/firms/me", payload);
}
