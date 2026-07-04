"use client";

import { useToastStore } from "@/store/toast-store";
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";

const ICONS = {
  success: CheckCircle,
  error: AlertCircle,
  info: Info,
  warning: AlertTriangle,
};

const STYLES = {
  success: "alert-success",
  error: "alert-error",
  info: "alert-info",
  warning: "alert-warning",
};

export default function Toaster() {
  const { toasts, remove } = useToastStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((t) => {
        const Icon = ICONS[t.type];
        return (
          <div
            key={t.id}
            className={cn(
              "alert shadow-lg pointer-events-auto animate-in slide-in-from-right-4 fade-in duration-200",
              STYLES[t.type]
            )}
          >
            <Icon size={16} className="shrink-0" />
            <span className="text-sm flex-1">{t.message}</span>
            <button
              onClick={() => remove(t.id)}
              className="btn btn-ghost btn-xs btn-square opacity-60 hover:opacity-100"
            >
              <X size={12} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
