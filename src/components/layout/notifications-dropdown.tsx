"use client";

import { useRef, useEffect, useState } from "react";
import { Bell, FileText, Info, AlertTriangle, Check } from "lucide-react";
import { useNotificationStore } from "@/store/notification-store";
import { cn } from "@/lib/utils";
import Link from "next/link";
import type { NotificationType } from "@/types/notification";

const TYPE_ICON: Record<NotificationType, React.ElementType> = {
  report: FileText,
  info: Info,
  warning: AlertTriangle,
};

const TYPE_COLOR: Record<NotificationType, string> = {
  report: "text-primary bg-primary/10",
  info: "text-info bg-info/10",
  warning: "text-warning bg-warning/10",
};

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(mins / 60);
  const days = Math.floor(hours / 24);
  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  if (mins > 0) return `${mins}m ago`;
  return "Just now";
}

export default function NotificationsDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { notifications, markRead, markAllRead, unreadCount } = useNotificationStore();
  const count = unreadCount();

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="btn btn-ghost btn-sm btn-square relative"
        aria-label="Notifications"
      >
        <Bell size={16} />
        {count > 0 && (
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-primary border border-base-100" />
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1.5 w-80 bg-base-100 border border-base-300 rounded-xl shadow-xl z-50 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-base-200">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-sm">Notifications</span>
              {count > 0 && (
                <span className="badge badge-primary badge-xs">{count}</span>
              )}
            </div>
            {count > 0 && (
              <button
                onClick={markAllRead}
                className="text-xs text-primary hover:underline flex items-center gap-1"
              >
                <Check size={11} />
                Mark all read
              </button>
            )}
          </div>

          {/* List */}
          <div className="max-h-80 overflow-y-auto divide-y divide-base-200">
            {notifications.length === 0 ? (
              <div className="py-10 text-center text-base-content/40 text-sm">
                No notifications
              </div>
            ) : (
              notifications.map((n) => {
                const Icon = TYPE_ICON[n.type];
                const content = (
                  <div
                    className={cn(
                      "flex gap-3 px-4 py-3 hover:bg-base-200 transition-colors cursor-pointer",
                      !n.read && "bg-primary/5"
                    )}
                    onClick={() => markRead(n.id)}
                  >
                    <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center shrink-0", TYPE_COLOR[n.type])}>
                      <Icon size={14} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className={cn("text-sm font-medium leading-tight", !n.read && "text-base-content")}>{n.title}</p>
                        {!n.read && <span className="w-2 h-2 rounded-full bg-primary shrink-0 mt-1" />}
                      </div>
                      <p className="text-xs text-base-content/50 mt-0.5 line-clamp-2">{n.body}</p>
                      <p className="text-xs text-base-content/30 mt-1">{timeAgo(n.createdAt)}</p>
                    </div>
                  </div>
                );

                return n.href ? (
                  <Link key={n.id} href={n.href} onClick={() => { markRead(n.id); setOpen(false); }}>
                    {content}
                  </Link>
                ) : (
                  <div key={n.id}>{content}</div>
                );
              })
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-base-200 px-4 py-2.5 text-center">
            <span className="text-xs text-base-content/40">
              {notifications.length} notification{notifications.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
