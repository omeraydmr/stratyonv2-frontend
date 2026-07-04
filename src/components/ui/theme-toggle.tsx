"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { useThemeStore } from "@/store/theme-store";

export default function ThemeToggle() {
  const { theme, toggle } = useThemeStore();

  // Sync persisted theme to DOM on first mount
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <button
      onClick={toggle}
      className="btn btn-ghost btn-sm btn-square"
      aria-label={theme === "night" ? "Switch to light mode" : "Switch to dark mode"}
    >
      {theme === "night" ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
