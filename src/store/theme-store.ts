"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type Theme = "night" | "light";

interface ThemeStore {
  theme: Theme;
  toggle: () => void;
  setTheme: (t: Theme) => void;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set) => ({
      theme: "night",
      toggle: () =>
        set((s) => {
          const next = s.theme === "night" ? "light" : "night";
          document.documentElement.setAttribute("data-theme", next);
          return { theme: next };
        }),
      setTheme: (t) => {
        document.documentElement.setAttribute("data-theme", t);
        set({ theme: t });
      },
    }),
    { name: "theme" }
  )
);
