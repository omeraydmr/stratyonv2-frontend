"use client";

import { usePanelStore } from "@/store/panel-store";
import { useChatbot } from "@/hooks/use-chatbot";
import { Bot, ChevronRight, ChevronLeft, Send, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useRef, useEffect } from "react";
import type { ChatMessage } from "@/types/chatbot";

function Message({ msg }: { msg: ChatMessage }) {
  const isUser = msg.role === "user";
  return (
    <div className={cn("flex", isUser ? "justify-end" : "justify-start")}>
      {!isUser && (
        <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center mr-2 shrink-0 mt-0.5">
          <Bot size={14} className="text-primary" />
        </div>
      )}
      <div
        className={cn(
          "max-w-[80%] rounded-2xl px-3 py-2 text-sm",
          isUser
            ? "bg-primary text-primary-content rounded-tr-sm"
            : "bg-base-200 text-base-content rounded-tl-sm"
        )}
      >
        {msg.content}
      </div>
    </div>
  );
}

export default function ChatbotPanel() {
  const { chatbotOpen, toggleChatbot } = usePanelStore();
  const { messages, isLoading, send, isSending } = useChatbot("firm_001");
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    const text = input.trim();
    if (!text || isSending) return;
    setInput("");
    send(text);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <aside
      className={cn(
        "relative flex flex-col bg-base-100 border-l border-base-300 panel-transition shrink-0",
        chatbotOpen ? "w-80" : "w-0 overflow-hidden"
      )}
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-4 border-b border-base-300 h-16 shrink-0">
        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
          <Bot size={16} className="text-primary" />
        </div>
        <div>
          <p className="font-semibold text-sm">AI Advisor</p>
          <p className="text-xs text-success flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-success inline-block" />
            Online
          </p>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {isLoading ? (
          <div className="flex justify-start">
            <div className="bg-base-200 rounded-2xl rounded-tl-sm px-3 py-2">
              <span className="loading loading-dots loading-sm" />
            </div>
          </div>
        ) : (
          messages.map((msg) => <Message key={msg.id} msg={msg} />)
        )}
        {isSending && (
          <div className="flex justify-start">
            <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center mr-2 shrink-0">
              <Bot size={14} className="text-primary" />
            </div>
            <div className="bg-base-200 rounded-2xl rounded-tl-sm px-3 py-2">
              <span className="loading loading-dots loading-sm" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="p-3 border-t border-base-300 shrink-0">
        <div className="flex gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about your firm..."
            rows={1}
            className="textarea textarea-bordered flex-1 resize-none text-sm min-h-[40px] py-2.5"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isSending}
            className="btn btn-primary btn-square btn-sm self-end"
          >
            {isSending ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
          </button>
        </div>
      </div>

      {/* Toggle button */}
      <button
        onClick={toggleChatbot}
        className={cn(
          "absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-base-100 border border-base-300 flex items-center justify-center hover:bg-base-200 z-10 shadow-sm",
          !chatbotOpen && "left-0 -translate-x-full rounded-r-none border-r-0"
        )}
        aria-label={chatbotOpen ? "Close chatbot" : "Open chatbot"}
      >
        {chatbotOpen ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </aside>
  );
}
