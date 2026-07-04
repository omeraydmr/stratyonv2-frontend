"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { useCommandStore } from "@/store/command-store";
import { useReports } from "@/hooks/use-reports";
import {
  Search, LayoutDashboard, FileText, BarChart3,
  Settings, LogOut, ArrowRight, Clock, CheckCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface CommandItem {
  id: string;
  label: string;
  sub?: string;
  icon: React.ElementType;
  action: () => void;
  group: string;
}

export default function CommandPalette() {
  const { open, setOpen } = useCommandStore();
  const router = useRouter();
  const { data: reports } = useReports();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const nav = (href: string) => { setOpen(false); router.push(href); };

  const staticItems: CommandItem[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, action: () => nav("/dashboard"), group: "Navigate" },
    { id: "reports", label: "Reports", icon: FileText, action: () => nav("/reports"), group: "Navigate" },
    { id: "analytics", label: "Analytics", icon: BarChart3, action: () => nav("/analytics"), group: "Navigate" },
    { id: "settings", label: "Settings", icon: Settings, action: () => nav("/settings"), group: "Navigate" },
    {
      id: "logout", label: "Sign out", icon: LogOut,
      action: () => {
        localStorage.removeItem("auth_token");
        localStorage.removeItem("auth_user");
        nav("/login");
      },
      group: "Account",
    },
  ];

  const reportItems: CommandItem[] = useMemo(
    () =>
      (reports ?? []).map((r) => ({
        id: r.id,
        label: r.title,
        sub: r.status === "completed" && r.score != null ? `Score: ${r.score}/100` : r.status,
        icon: r.status === "completed" ? CheckCircle : Clock,
        action: () => nav(`/reports/${r.id}`),
        group: "Reports",
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [reports]
  );

  const allItems = [...staticItems, ...reportItems];

  const filtered = useMemo(() => {
    if (!query) return allItems;
    const q = query.toLowerCase();
    return allItems.filter(
      (i) => i.label.toLowerCase().includes(q) || i.sub?.toLowerCase().includes(q) || i.group.toLowerCase().includes(q)
    );
  }, [query, allItems]);

  const groups = useMemo(() => {
    const map = new Map<string, CommandItem[]>();
    for (const item of filtered) {
      if (!map.has(item.group)) map.set(item.group, []);
      map.get(item.group)!.push(item);
    }
    return map;
  }, [filtered]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen(!open);
      }
      if (!open) return;
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowDown") { e.preventDefault(); setSelected((s) => Math.min(s + 1, filtered.length - 1)); }
      if (e.key === "ArrowUp") { e.preventDefault(); setSelected((s) => Math.max(s - 1, 0)); }
      if (e.key === "Enter") { e.preventDefault(); filtered[selected]?.action(); }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, filtered, selected, setOpen]);

  // Scroll selected item into view
  useEffect(() => {
    const el = listRef.current?.querySelector(`[data-idx="${selected}"]`);
    el?.scrollIntoView({ block: "nearest" });
  }, [selected]);

  if (!open) return null;

  let globalIdx = 0;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />

      {/* Panel */}
      <div className="relative w-full max-w-lg bg-base-100 border border-base-300 rounded-2xl shadow-2xl overflow-hidden">
        {/* Search input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-base-200">
          <Search size={16} className="text-base-content/40 shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => { setQuery(e.target.value); setSelected(0); }}
            placeholder="Search reports, navigate pages…"
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-base-content/30"
          />
          <kbd className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 rounded border border-base-300 text-xs text-base-content/30 font-mono">
            Esc
          </kbd>
        </div>

        {/* Results */}
        <div ref={listRef} className="max-h-80 overflow-y-auto py-2">
          {filtered.length === 0 ? (
            <p className="text-center text-sm text-base-content/30 py-8">No results for &ldquo;{query}&rdquo;</p>
          ) : (
            Array.from(groups.entries()).map(([group, items]) => (
              <div key={group}>
                <p className="px-4 py-1.5 text-xs font-semibold text-base-content/30 uppercase tracking-wider">
                  {group}
                </p>
                {items.map((item) => {
                  const idx = globalIdx++;
                  const isSelected = idx === selected;
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      data-idx={idx}
                      onClick={item.action}
                      onMouseEnter={() => setSelected(idx)}
                      className={cn(
                        "flex items-center gap-3 w-full px-4 py-2.5 text-left transition-colors",
                        isSelected ? "bg-primary text-primary-content" : "hover:bg-base-200"
                      )}
                    >
                      <Icon size={15} className={cn("shrink-0", isSelected ? "text-primary-content" : "text-base-content/40")} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{item.label}</p>
                        {item.sub && (
                          <p className={cn("text-xs truncate", isSelected ? "text-primary-content/70" : "text-base-content/40")}>
                            {item.sub}
                          </p>
                        )}
                      </div>
                      <ArrowRight size={13} className={cn("shrink-0", isSelected ? "text-primary-content/60" : "text-base-content/20")} />
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        {/* Footer hint */}
        <div className="flex items-center gap-3 px-4 py-2.5 border-t border-base-200 text-xs text-base-content/25">
          <span><kbd className="font-mono">↑↓</kbd> navigate</span>
          <span><kbd className="font-mono">↵</kbd> select</span>
          <span><kbd className="font-mono">Esc</kbd> close</span>
        </div>
      </div>
    </div>
  );
}
