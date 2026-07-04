"use client";

import { useState, useMemo } from "react";
import { useReports } from "@/hooks/use-reports";
import {
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  Plus,
  Loader2,
  Search,
  Tag,
  CalendarDays,
  ArrowRight,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import type { Report, ReportStatus } from "@/types/report";
import { cn } from "@/lib/utils";
import Link from "next/link";
import NewReportModal from "@/components/layout/new-report-modal";

type SortField = "date" | "score" | "title";
type SortDir = "asc" | "desc";

type FilterTab = "all" | "in_progress" | "completed" | "pending" | "failed";

const TABS: { value: FilterTab; label: string }[] = [
  { value: "all", label: "All" },
  { value: "in_progress", label: "Ongoing" },
  { value: "pending", label: "Pending" },
  { value: "completed", label: "Completed" },
  { value: "failed", label: "Failed" },
];

const STATUS_CONFIG: Record<ReportStatus, { label: string; badgeClass: string; icon: React.ElementType }> = {
  completed: { label: "Completed", badgeClass: "badge-success", icon: CheckCircle },
  in_progress: { label: "In Progress", badgeClass: "badge-warning", icon: Loader2 },
  pending: { label: "Pending", badgeClass: "badge-ghost", icon: Clock },
  failed: { label: "Failed", badgeClass: "badge-error", icon: AlertCircle },
};

function ReportCard({ report }: { report: Report }) {
  const { label, badgeClass, icon: Icon } = STATUS_CONFIG[report.status];
  return (
    <Link
      href={`/reports/${report.id}`}
      className="card bg-base-100 border border-base-300 hover:border-primary/40 hover:shadow-md transition-all group"
    >
      <div className="card-body p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <span className={cn("badge badge-sm gap-1", badgeClass)}>
                <Icon size={10} className={report.status === "in_progress" ? "animate-spin" : ""} />
                {label}
              </span>
              {report.score !== undefined && (
                <span className="badge badge-sm badge-outline font-semibold text-primary border-primary/30">
                  {report.score}/100
                </span>
              )}
            </div>
            <h3 className="font-semibold text-base group-hover:text-primary transition-colors truncate">
              {report.title}
            </h3>
            {report.summary && (
              <p className="text-sm text-base-content/50 mt-1 line-clamp-2">{report.summary}</p>
            )}
          </div>
          <ArrowRight size={16} className="text-base-content/20 group-hover:text-primary transition-colors shrink-0 mt-1" />
        </div>

        <div className="flex items-center justify-between mt-3 pt-3 border-t border-base-200">
          <div className="flex items-center gap-3 text-xs text-base-content/40">
            <span className="flex items-center gap-1">
              <CalendarDays size={11} />
              {new Date(report.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            {report.completedAt && (
              <span className="flex items-center gap-1 text-success/70">
                <CheckCircle size={11} />
                {new Date(report.completedAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
              </span>
            )}
          </div>
          {report.tags.length > 0 && (
            <div className="flex items-center gap-1">
              <Tag size={10} className="text-base-content/30" />
              <div className="flex gap-1 flex-wrap justify-end">
                {report.tags.slice(0, 3).map((t) => (
                  <span key={t} className="badge badge-xs badge-outline opacity-60">{t}</span>
                ))}
                {report.tags.length > 3 && (
                  <span className="badge badge-xs opacity-40">+{report.tags.length - 3}</span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}

function EmptyState({ filter }: { filter: FilterTab }) {
  const messages: Record<FilterTab, { title: string; sub: string }> = {
    all: { title: "No reports yet", sub: "Create your first report to get started." },
    in_progress: { title: "No ongoing reports", sub: "Reports being processed will appear here." },
    pending: { title: "No pending reports", sub: "Reports waiting in queue will appear here." },
    completed: { title: "No completed reports", sub: "Finished reports will appear here." },
    failed: { title: "No failed reports", sub: "Reports that couldn't complete will appear here." },
  };
  const { title, sub } = messages[filter];
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center text-base-content/40">
      <FileText size={48} className="mb-4 opacity-30" />
      <p className="font-medium">{title}</p>
      <p className="text-sm mt-1">{sub}</p>
    </div>
  );
}

function SortButton({
  field, label, active, dir, onClick,
}: { field: SortField; label: string; active: boolean; dir: SortDir; onClick: () => void }) {
  const Icon = active ? (dir === "asc" ? ArrowUp : ArrowDown) : ArrowUpDown;
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors",
        active
          ? "border-primary bg-primary/10 text-primary"
          : "border-base-300 text-base-content/50 hover:border-base-content/30 hover:text-base-content"
      )}
    >
      {label}
      <Icon size={11} />
    </button>
  );
}

export default function ReportsPage() {
  const { data: reports, isLoading } = useReports();
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [sortField, setSortField] = useState<SortField>("date");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const handleSort = (field: SortField) => {
    if (sortField === field) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortField(field); setSortDir("desc"); }
  };

  const filtered = useMemo(() => {
    const base = (reports ?? []).filter((r) => {
      const matchesTab = activeTab === "all" || r.status === activeTab;
      const matchesSearch =
        search === "" ||
        r.title.toLowerCase().includes(search.toLowerCase()) ||
        r.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      return matchesTab && matchesSearch;
    });

    return [...base].sort((a, b) => {
      let cmp = 0;
      if (sortField === "date") cmp = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      else if (sortField === "score") cmp = (a.score ?? -1) - (b.score ?? -1);
      else if (sortField === "title") cmp = a.title.localeCompare(b.title);
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [reports, activeTab, search, sortField, sortDir]);

  const countByStatus = (status: ReportStatus) =>
    reports?.filter((r) => r.status === status).length ?? 0;

  return (
    <>
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Page header */}
        <div className="px-6 pt-6 pb-0 shrink-0">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h1 className="text-xl font-bold">Reports</h1>
              <p className="text-base-content/50 text-sm mt-0.5">
                {reports ? `${reports.length} report${reports.length !== 1 ? "s" : ""} total` : "Loading…"}
              </p>
            </div>
            <button
              onClick={() => setModalOpen(true)}
              className="btn btn-primary gap-2"
            >
              <Plus size={16} />
              New Report
            </button>
          </div>

          {/* Search + Sort row */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <div className="relative flex-1 min-w-48 max-w-sm">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/30" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                type="text"
                placeholder="Search by title or tag…"
                className="input input-bordered w-full pl-9 text-sm"
              />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-base-content/40 mr-1">Sort:</span>
              <SortButton field="date" label="Date" active={sortField === "date"} dir={sortDir} onClick={() => handleSort("date")} />
              <SortButton field="score" label="Score" active={sortField === "score"} dir={sortDir} onClick={() => handleSort("score")} />
              <SortButton field="title" label="Title" active={sortField === "title"} dir={sortDir} onClick={() => handleSort("title")} />
            </div>
          </div>

          {/* Filter tabs */}
          <div className="flex gap-1 border-b border-base-300">
            {TABS.map((tab) => {
              const count =
                tab.value === "all"
                  ? (reports?.length ?? 0)
                  : countByStatus(tab.value as ReportStatus);
              return (
                <button
                  key={tab.value}
                  onClick={() => setActiveTab(tab.value)}
                  className={cn(
                    "flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors",
                    activeTab === tab.value
                      ? "border-primary text-primary"
                      : "border-transparent text-base-content/50 hover:text-base-content"
                  )}
                >
                  {tab.label}
                  {count > 0 && (
                    <span
                      className={cn(
                        "badge badge-xs",
                        activeTab === tab.value ? "badge-primary" : "badge-ghost"
                      )}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {isLoading ? (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="skeleton h-40 rounded-xl" />
              ))}
            </div>
          ) : filtered?.length === 0 ? (
            <EmptyState filter={activeTab} />
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {filtered?.map((report) => (
                <ReportCard key={report.id} report={report} />
              ))}
            </div>
          )}
        </div>
      </div>

      <NewReportModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
