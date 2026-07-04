"use client";

import { useState } from "react";
import { useReports } from "@/hooks/use-reports";
import { FileText, Clock, CheckCircle, AlertCircle, Plus, Loader2 } from "lucide-react";
import type { ReportStatus } from "@/types/report";
import { cn } from "@/lib/utils";
import Link from "next/link";
import NewReportModal from "./new-report-modal";

function StatusBadge({ status }: { status: ReportStatus }) {
  const map = {
    completed: { label: "Completed", class: "badge-success", icon: CheckCircle },
    in_progress: { label: "In Progress", class: "badge-warning", icon: Loader2 },
    pending: { label: "Pending", class: "badge-ghost", icon: Clock },
    failed: { label: "Failed", class: "badge-error", icon: AlertCircle },
  };
  const { label, class: cls, icon: Icon } = map[status];
  return (
    <span className={cn("badge badge-sm gap-1", cls)}>
      <Icon size={10} className={status === "in_progress" ? "animate-spin" : ""} />
      {label}
    </span>
  );
}

export default function ReportList() {
  const { data: reports, isLoading } = useReports();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className="card bg-base-100 h-full flex flex-col border border-base-300">
        <div className="flex items-center justify-between px-5 py-4 border-b border-base-300">
          <div className="flex items-center gap-2">
            <FileText size={16} className="text-primary" />
            <h2 className="font-semibold text-sm">Reports</h2>
            {reports && (
              <span className="badge badge-primary badge-sm">{reports.length}</span>
            )}
          </div>
          <button
            onClick={() => setModalOpen(true)}
            className="btn btn-primary btn-sm gap-1"
          >
            <Plus size={14} />
            New Report
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="skeleton h-16 w-full rounded-lg" />
            ))
          ) : reports?.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center py-10 text-base-content/40">
              <FileText size={32} className="mb-2" />
              <p className="text-sm">No reports yet</p>
              <p className="text-xs">Create your first report to get started.</p>
            </div>
          ) : (
            reports?.map((report) => (
              <Link
                key={report.id}
                href={`/reports/${report.id}`}
                className="flex items-start justify-between p-3 rounded-lg hover:bg-base-200 transition-colors cursor-pointer group"
              >
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm truncate group-hover:text-primary transition-colors">
                    {report.title}
                  </p>
                  <p className="text-xs text-base-content/50 mt-0.5">
                    {new Date(report.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                  {report.tags.length > 0 && (
                    <div className="flex gap-1 mt-1.5 flex-wrap">
                      {report.tags.map((t) => (
                        <span key={t} className="badge badge-xs badge-outline">{t}</span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="ml-3 flex flex-col items-end gap-2 shrink-0">
                  <StatusBadge status={report.status} />
                  {report.score !== undefined && (
                    <span className="text-xs font-semibold text-primary">{report.score}/100</span>
                  )}
                </div>
              </Link>
            ))
          )}
        </div>
      </div>

      <NewReportModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
