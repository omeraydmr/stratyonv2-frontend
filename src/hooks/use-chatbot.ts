"use client";

import { useState, useEffect } from "react";
import { useMutation } from "@tanstack/react-query";
import { getChatHistory, sendMessage } from "@/services/chatbot";
import type { ChatMessage } from "@/types/chatbot";

export function useChatbot(firmId: string) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getChatHistory()
      .then(setMessages)
      .finally(() => setIsLoading(false));
  }, []);

  const { mutate: send, isPending: isSending } = useMutation({
    mutationFn: (content: string) => sendMessage({ content, firmId }),
    onMutate: (content) => {
      const optimistic: ChatMessage = {
        id: `temp_${Date.now()}`,
        role: "user",
        content,
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, optimistic]);
    },
    onSuccess: (assistantMsg) => {
      setMessages((prev) => [...prev, assistantMsg]);
    },
  });

  return { messages, isLoading, send, isSending };
}
