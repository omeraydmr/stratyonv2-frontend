import { USE_MOCK } from "@/lib/mock-flag";
import { mockAuth } from "@/mock/handlers";
import type { AuthUser, RegisterPayload, LoginPayload } from "@/types/auth";
import apiClient from "./api-client";

export async function register(payload: RegisterPayload): Promise<AuthUser> {
  if (USE_MOCK) return mockAuth.register(payload);
  return apiClient.post("/auth/register", payload);
}

export async function login(payload: LoginPayload): Promise<AuthUser> {
  if (USE_MOCK) return mockAuth.login(payload.email);
  return apiClient.post("/auth/login", payload);
}

export async function logout(): Promise<void> {
  if (USE_MOCK) return;
  return apiClient.post("/auth/logout");
}
