export type MessageRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  createdAt: string;
}

export interface SendMessagePayload {
  content: string;
  firmId: string;
}

export interface ChatHistory {
  firmId: string;
  messages: ChatMessage[];
}
