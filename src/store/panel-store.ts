"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface PanelState {
  sidebarOpen: boolean;
  chatbotOpen: boolean;
  toggleSidebar: () => void;
  toggleChatbot: () => void;
  setSidebar: (open: boolean) => void;
  setChatbot: (open: boolean) => void;
}

export const usePanelStore = create<PanelState>()(
  persist(
    (set) => ({
      sidebarOpen: true,
      chatbotOpen: true,
      toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
      toggleChatbot: () => set((s) => ({ chatbotOpen: !s.chatbotOpen })),
      setSidebar: (open) => set({ sidebarOpen: open }),
      setChatbot: (open) => set({ chatbotOpen: open }),
    }),
    { name: "panel-state" }
  )
);
