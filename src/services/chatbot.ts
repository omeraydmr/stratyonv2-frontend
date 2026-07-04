import { USE_MOCK } from "@/lib/mock-flag";
import { mockChatbot } from "@/mock/handlers";
import type { ChatMessage, SendMessagePayload } from "@/types/chatbot";
import apiClient from "./api-client";

export async function getChatHistory(): Promise<ChatMessage[]> {
  if (USE_MOCK) return mockChatbot.getHistory();
  return apiClient.get("/chatbot/history");
}

export async function sendMessage(payload: SendMessagePayload): Promise<ChatMessage> {
  if (USE_MOCK) return mockChatbot.sendMessage(payload);
  return apiClient.post("/chatbot/message", payload);
}
