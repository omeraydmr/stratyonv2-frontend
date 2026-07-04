"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { getReportDetail } from "@/services/reports";
import { useReport } from "@/hooks/use-reports";
import {
  ArrowLeft,
  CheckCircle,
  Clock,
  AlertCircle,
  Loader2,
  Tag,
  CalendarDays,
  TrendingUp,
  AlertTriangle,
  Lightbulb,
  Zap,
  Download,
  Share2,
} from "lucide-react";
import { toast } from "@/store/toast-store";
import type { ReportStatus, FindingSeverity, RecommendationPriority } from "@/types/report";
import { cn } from "@/lib/utils";

/* ── Status config ─────────────────────────── */
const STATUS_CONFIG: Record<ReportStatus, { label: string; cls: string; icon: React.ElementType }> = {
  completed: { label: "Completed", cls: "badge-success", icon: CheckCircle },
  in_progress: { label: "In Progress", cls: "badge-warning", icon: Loader2 },
  pending: { label: "Pending", cls: "badge-ghost", icon: Clock },
  failed: { label: "Failed", cls: "badge-error", icon: AlertCircle },
};

/* ── Score ring ─────────────────────────────── */
function ScoreRing({ score }: { score: number }) {
  const color = score >= 75 ? "text-success" : score >= 50 ? "text-warning" : "text-error";
  return (
    <div className="relative w-28 h-28 shrink-0">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
        <circle cx="18" cy="18" r="15.9" fill="none" stroke="currentColor" strokeWidth="2" className="text-base-300" />
        <circle
          cx="18" cy="18" r="15.9" fill="none" strokeWidth="2.5"
          strokeDasharray={`${score} ${100 - score}`}
          strokeLinecap="round"
          stroke="currentColor"
          className={color}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={cn("text-2xl font-bold", color)}>{score}</span>
        <span className="text-xs text-base-content/50">/100</span>
      </div>
    </div>
  );
}

/* ── Finding card ───────────────────────────── */
const FINDING_STYLE: Record<FindingSeverity, { border: string; icon: React.ElementType; iconColor: string; badge: string }> = {
  positive: { border: "border-success/20 bg-success/5", icon: TrendingUp, iconColor: "text-success", badge: "badge-success" },
  warning: { border: "border-warning/20 bg-warning/5", icon: AlertTriangle, iconColor: "text-warning", badge: "badge-warning" },
  critical: { border: "border-error/20 bg-error/5", icon: AlertCircle, iconColor: "text-error", badge: "badge-error" },
};

/* ── Recommendation card ────────────────────── */
const PRIORITY_STYLE: Record<RecommendationPriority, { badge: string; label: string }> = {
  high: { badge: "badge-error", label: "High Priority" },
  medium: { badge: "badge-warning", label: "Medium Priority" },
  low: { badge: "badge-ghost", label: "Low Priority" },
};

/* ── Page ───────────────────────────────────── */
export default function ReportDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const queryClient = useQueryClient();
  const prevStatus = useRef<string | undefined>(undefined);

  const { data: report, isLoading, error } = useReport(id);

  const { data: detail, isLoading: detailLoading } = useQuery({
    queryKey: ["report-detail", id],
    queryFn: () => getReportDetail(id),
    enabled: !!report && report.status === "completed",
  });

  // When a report transitions to completed, invalidate its detail so it loads fresh
  useEffect(() => {
    if (prevStatus.current && prevStatus.current !== "completed" && report?.status === "completed") {
      queryClient.invalidateQueries({ queryKey: ["report-detail", id] });
    }
    prevStatus.current = report?.status;
  }, [report?.status, id, queryClient]);

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  if (error || !report) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-3">
        <AlertCircle size={40} className="text-error" />
        <p className="text-base-content/60">Report not found</p>
        <button onClick={() => router.back()} className="btn btn-ghost btn-sm">Go back</button>
      </div>
    );
  }

  const status = STATUS_CONFIG[report.status];
  const StatusIcon = status.icon;

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="flex items-center justify-between mb-6">
        <button onClick={() => router.back()} className="btn btn-ghost btn-sm gap-2">
          <ArrowLeft size={16} /> Back
        </button>
        {report.status === "completed" && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => toast.info("Share link copied to clipboard.")}
              className="btn btn-ghost btn-sm gap-1.5"
            >
              <Share2 size={14} />
              Share
            </button>
            <button
              onClick={() => toast.info("PDF export is available once the backend is connected.")}
              className="btn btn-outline btn-sm gap-1.5"
            >
              <Download size={14} />
              Export PDF
            </button>
          </div>
        )}
      </div>

      <div className="max-w-4xl mx-auto space-y-5">

        {/* Header card */}
        <div className="card bg-base-100 border border-base-300">
          <div className="card-body">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="flex-1 min-w-0">
                <span className={cn("badge badge-sm gap-1 mb-3", status.cls)}>
                  <StatusIcon size={11} className={report.status === "in_progress" ? "animate-spin" : ""} />
                  {status.label}
                </span>
                <h1 className="text-2xl font-bold">{report.title}</h1>
                <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-base-content/50">
                  <span className="flex items-center gap-1">
                    <CalendarDays size={13} />
                    {new Date(report.createdAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                  </span>
                  {report.completedAt && (
                    <span className="flex items-center gap-1 text-success/70">
                      <CheckCircle size={13} />
                      Completed {new Date(report.completedAt).toLocaleDateString("en-US", { month: "long", day: "numeric" })}
                    </span>
                  )}
                </div>
                {report.tags.length > 0 && (
                  <div className="flex items-center gap-2 mt-3 flex-wrap">
                    <Tag size={12} className="text-base-content/30" />
                    {report.tags.map((t) => (
                      <span key={t} className="badge badge-outline badge-sm">{t}</span>
                    ))}
                  </div>
                )}
              </div>
              {report.score !== undefined && <ScoreRing score={report.score} />}
            </div>
          </div>
        </div>

        {/* Summary */}
        {report.summary && (
          <div className="card bg-base-100 border border-base-300">
            <div className="card-body">
              <h2 className="font-semibold text-base mb-2">Executive Summary</h2>
              <p className="text-base-content/70 leading-relaxed text-sm">{report.summary}</p>
            </div>
          </div>
        )}

        {/* Findings */}
        {report.status === "completed" && (
          <div className="card bg-base-100 border border-base-300">
            <div className="card-body">
              <div className="flex items-center gap-2 mb-4">
                <Lightbulb size={16} className="text-primary" />
                <h2 className="font-semibold text-base">Key Findings</h2>
                {!detailLoading && detail && (
                  <span className="badge badge-ghost badge-sm">{detail.findings.length}</span>
                )}
              </div>

              {detailLoading ? (
                <div className="space-y-3">
                  {[1, 2, 3].map((i) => <div key={i} className="skeleton h-20 rounded-xl" />)}
                </div>
              ) : detail?.findings.length ? (
                <div className="space-y-3">
                  {detail.findings.map((f) => {
                    const { border, icon: FIcon, iconColor, badge } = FINDING_STYLE[f.severity];
                    return (
                      <div key={f.id} className={cn("rounded-xl border p-4", border)}>
                        <div className="flex items-start gap-3">
                          <FIcon size={16} className={cn("shrink-0 mt-0.5", iconColor)} />
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <p className="font-medium text-sm">{f.title}</p>
                              <span className={cn("badge badge-xs capitalize", badge)}>{f.severity}</span>
                            </div>
                            <p className="text-sm text-base-content/60 leading-relaxed">{f.detail}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-sm text-base-content/40">No findings available for this report.</p>
              )}
            </div>
          </div>
        )}

        {/* Recommendations */}
        {report.status === "completed" && (
          <div className="card bg-base-100 border border-base-300">
            <div className="card-body">
              <div className="flex items-center gap-2 mb-4">
                <Zap size={16} className="text-primary" />
                <h2 className="font-semibold text-base">Recommendations</h2>
                {!detailLoading && detail && (
                  <span className="badge badge-ghost badge-sm">{detail.recommendations.length}</span>
                )}
              </div>

              {detailLoading ? (
                <div className="space-y-3">
                  {[1, 2].map((i) => <div key={i} className="skeleton h-28 rounded-xl" />)}
                </div>
              ) : detail?.recommendations.length ? (
                <div className="space-y-3">
                  {detail.recommendations.map((r) => {
                    const { badge, label } = PRIORITY_STYLE[r.priority];
                    return (
                      <div key={r.id} className="rounded-xl border border-base-300 p-4 hover:border-primary/30 transition-colors">
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <p className="font-medium text-sm">{r.title}</p>
                          <span className={cn("badge badge-sm shrink-0", badge)}>{label}</span>
                        </div>
                        <p className="text-sm text-base-content/60 leading-relaxed mb-3">{r.detail}</p>
                        <div className="flex gap-4 text-xs text-base-content/40">
                          <span>Effort: <span className="font-medium text-base-content/60">{r.effort}</span></span>
                          <span>Impact: <span className="font-medium text-base-content/60">{r.impact}</span></span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-sm text-base-content/40">No recommendations available for this report.</p>
              )}
            </div>
          </div>
        )}

        {/* In-progress / pending states */}
        {report.status === "in_progress" && (
          <div className="card bg-base-100 border border-warning/30">
            <div className="card-body flex-row items-center gap-4">
              <span className="loading loading-spinner loading-md text-warning" />
              <div>
                <p className="font-medium">Analysis in progress</p>
                <p className="text-sm text-base-content/50">Findings and recommendations will appear here once complete.</p>
              </div>
            </div>
          </div>
        )}
        {report.status === "pending" && (
          <div className="card bg-base-100 border border-base-300">
            <div className="card-body text-center py-10">
              <Clock size={36} className="text-base-content/20 mx-auto mb-3" />
              <p className="font-medium">Queued for analysis</p>
              <p className="text-sm text-base-content/50">Processing will begin shortly.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
