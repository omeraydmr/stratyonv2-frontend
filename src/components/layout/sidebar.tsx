"use client";

import { usePanelStore } from "@/store/panel-store";
import { BarChart3, FileText, ChevronLeft, ChevronRight, LayoutDashboard, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/reports", icon: FileText, label: "Reports" },
  { href: "/analytics", icon: BarChart3, label: "Analytics" },
];

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <>
      {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
        const active = pathname === href || pathname.startsWith(href + "/");
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              active
                ? "bg-primary text-primary-content"
                : "text-base-content/70 hover:bg-base-200 hover:text-base-content"
            )}
          >
            <Icon size={18} className="shrink-0" />
            <span className="truncate">{label}</span>
          </Link>
        );
      })}
    </>
  );
}

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
        <span className="text-primary-content text-sm font-bold">S</span>
      </div>
      <span className="font-bold text-base tracking-tight">Stratyon</span>
    </div>
  );
}

/* ── Mobile drawer ──────────────────────────── */
function MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  // Close on route change
  const pathname = usePathname();
  useEffect(() => { onClose(); }, [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity lg:hidden",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />
      {/* Drawer */}
      <aside
        className={cn(
          "fixed top-0 left-0 z-50 h-full w-64 bg-base-100 border-r border-base-300 flex flex-col transition-transform duration-250 lg:hidden",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between px-4 py-5 border-b border-base-300 h-16">
          <Logo />
          <button onClick={onClose} className="btn btn-ghost btn-sm btn-square">
            <X size={18} />
          </button>
        </div>
        <nav className="flex-1 py-4 flex flex-col gap-1 px-2">
          <NavLinks onNavigate={onClose} />
        </nav>
      </aside>
    </>
  );
}

/* ── Desktop sidebar ────────────────────────── */
function DesktopSidebar() {
  const { sidebarOpen, toggleSidebar } = usePanelStore();
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "relative hidden lg:flex flex-col bg-base-100 border-r border-base-300 panel-transition overflow-hidden shrink-0",
        sidebarOpen ? "w-56" : "w-16"
      )}
    >
      <div className="flex items-center gap-3 px-4 py-5 border-b border-base-300 h-16">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
          <span className="text-primary-content text-sm font-bold">S</span>
        </div>
        {sidebarOpen && <span className="font-bold text-base tracking-tight truncate">Stratyon</span>}
      </div>

      <nav className="flex-1 py-4 flex flex-col gap-1 px-2">
        {NAV_ITEMS.map(({ href, icon: Icon, label }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-primary text-primary-content"
                  : "text-base-content/70 hover:bg-base-200 hover:text-base-content"
              )}
            >
              <Icon size={18} className="shrink-0" />
              {sidebarOpen && <span className="truncate">{label}</span>}
            </Link>
          );
        })}
      </nav>

      <button
        onClick={toggleSidebar}
        className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-base-100 border border-base-300 flex items-center justify-center hover:bg-base-200 z-10 shadow-sm"
        aria-label={sidebarOpen ? "Collapse sidebar" : "Expand sidebar"}
      >
        {sidebarOpen ? <ChevronLeft size={12} /> : <ChevronRight size={12} />}
      </button>
    </aside>
  );
}

/* ── Exported component ─────────────────────── */
export default function Sidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile hamburger button — rendered in header space via absolute pos */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-3.5 left-4 z-30 btn btn-ghost btn-sm btn-square"
        aria-label="Open menu"
      >
        <Menu size={20} />
      </button>

      <MobileDrawer open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <DesktopSidebar />
    </>
  );
}
