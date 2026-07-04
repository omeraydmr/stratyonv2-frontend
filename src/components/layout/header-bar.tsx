"use client";

import { useRouter } from "next/navigation";
import { ChevronDown, LogOut, Settings, User, Search } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import NotificationsDropdown from "./notifications-dropdown";
import { useCommandStore } from "@/store/command-store";
import ThemeToggle from "@/components/ui/theme-toggle";
import Breadcrumbs from "./breadcrumbs";

function UserMenu() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const user =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("auth_user") ?? "{}")
      : {};

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("auth_token");
      localStorage.removeItem("auth_user");
    }
    router.replace("/login");
  };

  const initials = user?.companyName
    ? user.companyName.slice(0, 2).toUpperCase()
    : "??";

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-base-200 transition-colors"
      >
        <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-primary-content text-xs font-bold shrink-0">
          {initials}
        </div>
        <span className="text-sm font-medium hidden sm:block max-w-[120px] truncate">
          {user?.companyName ?? "Account"}
        </span>
        <ChevronDown size={14} className="text-base-content/40" />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1.5 w-52 bg-base-100 border border-base-300 rounded-xl shadow-xl z-50 py-1 overflow-hidden">
          <div className="px-4 py-3 border-b border-base-200">
            <p className="text-xs text-base-content/40">Signed in as</p>
            <p className="text-sm font-medium truncate">{user?.email ?? "—"}</p>
          </div>
          <button
            onClick={() => { setOpen(false); router.push("/settings"); }}
            className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm hover:bg-base-200 transition-colors"
          >
            <Settings size={14} className="text-base-content/50" />
            Settings
          </button>
          <button
            onClick={() => { setOpen(false); router.push("/settings"); }}
            className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm hover:bg-base-200 transition-colors"
          >
            <User size={14} className="text-base-content/50" />
            Profile
          </button>
          <div className="border-t border-base-200 mt-1 pt-1">
            <button
              onClick={handleLogout}
              className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm text-error hover:bg-error/10 transition-colors"
            >
              <LogOut size={14} />
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function HeaderBar() {
  const { setOpen } = useCommandStore();

  return (
    <header className="h-14 shrink-0 flex items-center justify-between pl-14 pr-5 lg:px-5 border-b border-base-300 bg-base-100">
      <Breadcrumbs />
      <div className="flex items-center gap-2">
        {/* ⌘K trigger */}
        <button
          onClick={() => setOpen(true)}
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-base-300 text-xs text-base-content/40 hover:border-base-content/30 hover:text-base-content/60 transition-colors"
        >
          <Search size={12} />
          <span>Search</span>
          <kbd className="font-mono text-[10px] border border-base-300 px-1 rounded">⌘K</kbd>
        </button>
        <button
          onClick={() => setOpen(true)}
          className="sm:hidden btn btn-ghost btn-sm btn-square"
          aria-label="Search"
        >
          <Search size={16} />
        </button>
        <ThemeToggle />
        <NotificationsDropdown />
        <UserMenu />
      </div>
    </header>
  );
}
