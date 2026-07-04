"use client";

import { useFirmMetrics } from "@/hooks/use-firm";
import { useReports } from "@/hooks/use-reports";
import {
  TrendingUp,
  TrendingDown,
  Minus,
  BarChart2,
  FileText,
  CheckCircle,
  Clock,
  AlertCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { KPI } from "@/types/firm";
import type { Report } from "@/types/report";

function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  accent = false,
}: {
  label: string;
  value: string | number;
  sub?: string;
  icon: React.ElementType;
  accent?: boolean;
}) {
  return (
    <div className={cn("card border", accent ? "bg-primary text-primary-content border-primary" : "bg-base-100 border-base-300")}>
      <div className="card-body p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className={cn("text-xs font-medium mb-1", accent ? "text-primary-content/70" : "text-base-content/50")}>
              {label}
            </p>
            <p className="text-3xl font-bold">{value}</p>
            {sub && (
              <p className={cn("text-xs mt-1", accent ? "text-primary-content/60" : "text-base-content/40")}>
                {sub}
              </p>
            )}
          </div>
          <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", accent ? "bg-primary-content/10" : "bg-primary/10")}>
            <Icon size={20} className={accent ? "text-primary-content" : "text-primary"} />
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiRow({ kpi }: { kpi: KPI }) {
  const statusColor = { good: "text-success", warning: "text-warning", critical: "text-error" }[kpi.status];
  const barColor = { good: "bg-success", warning: "bg-warning", critical: "bg-error" }[kpi.status];
  const pct = typeof kpi.value === "number" ? Math.min(kpi.value, 100) : 60;

  return (
    <div className="py-3 border-b border-base-200 last:border-0">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium">{kpi.label}</span>
        <span className={cn("text-sm font-bold", statusColor)}>
          {kpi.value}{kpi.unit}
          {kpi.change != null && (
            <span className="text-xs font-normal ml-1 opacity-70">
              {kpi.change >= 0 ? "+" : ""}{kpi.change}%
            </span>
          )}
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-base-300 overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all", barColor)}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function ChartPlaceholder({ label, height = "h-48" }: { label: string; height?: string }) {
  return (
    <div className={cn("rounded-xl border border-dashed border-base-300 flex items-center justify-center text-base-content/25 text-sm", height)}>
      <div className="text-center">
        <BarChart2 size={28} className="mx-auto mb-2 opacity-30" />
        {label}
      </div>
    </div>
  );
}

function ScoreSparkline({ reports }: { reports: Report[] }) {
  const points = reports
    .filter((r) => r.status === "completed" && r.score != null && r.completedAt)
    .sort((a, b) => new Date(a.completedAt!).getTime() - new Date(b.completedAt!).getTime())
    .slice(-10)
    .map((r) => ({ score: r.score!, date: r.completedAt! }));

  if (points.length < 2) {
    return (
      <ChartPlaceholder label="Complete more reports to see your score trend." height="h-52" />
    );
  }

  const W = 560, H = 160;
  const PAD = { top: 20, right: 20, bottom: 36, left: 36 };
  const innerW = W - PAD.left - PAD.right;
  const innerH = H - PAD.top - PAD.bottom;
  const scores = points.map((p) => p.score);
  const minS = Math.max(0, Math.min(...scores) - 8);
  const maxS = Math.min(100, Math.max(...scores) + 8);

  const sx = (i: number) => PAD.left + (i / (points.length - 1)) * innerW;
  const sy = (s: number) => PAD.top + innerH - ((s - minS) / (maxS - minS)) * innerH;

  const linePoints = points.map((p, i) => `${sx(i)},${sy(p.score)}`).join(" ");
  const areaPath = [
    `M ${sx(0)},${sy(points[0].score)}`,
    ...points.slice(1).map((p, i) => `L ${sx(i + 1)},${sy(p.score)}`),
    `L ${sx(points.length - 1)},${PAD.top + innerH}`,
    `L ${sx(0)},${PAD.top + innerH} Z`,
  ].join(" ");

  const gridVals = [minS, minS + (maxS - minS) / 2, maxS].map(Math.round);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-52" aria-label="Score trend sparkline">
      <defs>
        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="oklch(var(--p))" stopOpacity="0.2" />
          <stop offset="100%" stopColor="oklch(var(--p))" stopOpacity="0" />
        </linearGradient>
      </defs>

      {gridVals.map((v) => (
        <g key={v}>
          <line
            x1={PAD.left} y1={sy(v)} x2={PAD.left + innerW} y2={sy(v)}
            stroke="currentColor" strokeOpacity="0.08" strokeWidth="1"
          />
          <text x={PAD.left - 6} y={sy(v) + 4} textAnchor="end" fontSize="10" fill="currentColor" opacity="0.35">
            {v}
          </text>
        </g>
      ))}

      <path d={areaPath} fill="url(#areaGrad)" />

      <polyline
        points={linePoints} fill="none"
        stroke="oklch(var(--p))" strokeWidth="2"
        strokeLinecap="round" strokeLinejoin="round"
      />

      {points.map((p, i) => (
        <g key={i}>
          <circle cx={sx(i)} cy={sy(p.score)} r="4.5" fill="oklch(var(--p))" />
          <circle cx={sx(i)} cy={sy(p.score)} r="2" fill="white" />
          <text x={sx(i)} y={sy(p.score) - 10} textAnchor="middle" fontSize="10" fill="currentColor" opacity="0.65">
            {p.score}
          </text>
          <text x={sx(i)} y={PAD.top + innerH + 18} textAnchor="middle" fontSize="9" fill="currentColor" opacity="0.35">
            {new Date(p.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
          </text>
        </g>
      ))}
    </svg>
  );
}

export default function AnalyticsPage() {
  const { data: metrics, isLoading: metricsLoading } = useFirmMetrics();
  const { data: reports, isLoading: reportsLoading } = useReports();

  const completed = reports?.filter((r) => r.status === "completed").length ?? 0;
  const inProgress = reports?.filter((r) => r.status === "in_progress").length ?? 0;
  const pending = reports?.filter((r) => r.status === "pending").length ?? 0;
  const avgScore =
    reports && completed > 0
      ? Math.round(
          reports
            .filter((r) => r.score != null)
            .reduce((acc, r) => acc + (r.score ?? 0), 0) / completed
        )
      : null;

  const TrendIcon =
    metrics?.trend === "up" ? TrendingUp : metrics?.trend === "down" ? TrendingDown : Minus;

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-xl font-bold">Analytics</h1>
          <p className="text-base-content/50 text-sm mt-0.5">
            Performance overview for your firm.
          </p>
        </div>

        {/* Top stat cards */}
        {metricsLoading || reportsLoading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="skeleton h-28 rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label="Overall Score"
              value={metrics?.overallScore ?? "—"}
              sub={`${metrics?.trend === "up" ? "↑" : metrics?.trend === "down" ? "↓" : "—"} ${metrics?.trendPercent ?? 0}% vs last period`}
              icon={TrendIcon}
              accent
            />
            <StatCard
              label="Avg Report Score"
              value={avgScore ?? "—"}
              sub={`From ${completed} completed reports`}
              icon={FileText}
            />
            <StatCard
              label="Completed Reports"
              value={completed}
              sub={`${inProgress} ongoing · ${pending} pending`}
              icon={CheckCircle}
            />
            <StatCard
              label="Total Reports"
              value={reports?.length ?? 0}
              icon={Clock}
            />
          </div>
        )}

        {/* Two column: KPIs + status breakdown */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* KPI breakdown */}
          <div className="card bg-base-100 border border-base-300">
            <div className="card-body">
              <h2 className="card-title text-base mb-2">Key Performance Indicators</h2>
              {metricsLoading ? (
                <div className="space-y-3">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="skeleton h-10 rounded" />
                  ))}
                </div>
              ) : (
                metrics?.kpis.map((kpi) => <KpiRow key={kpi.label} kpi={kpi} />)
              )}
            </div>
          </div>

          {/* Report status breakdown */}
          <div className="card bg-base-100 border border-base-300">
            <div className="card-body">
              <h2 className="card-title text-base mb-4">Report Status Breakdown</h2>
              {reportsLoading ? (
                <div className="space-y-3">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="skeleton h-8 rounded" />
                  ))}
                </div>
              ) : (
                <div className="space-y-3">
                  {[
                    { label: "Completed", count: completed, icon: CheckCircle, color: "text-success", bar: "bg-success" },
                    { label: "In Progress", count: inProgress, icon: AlertCircle, color: "text-warning", bar: "bg-warning" },
                    { label: "Pending", count: pending, icon: Clock, color: "text-base-content/50", bar: "bg-base-300" },
                  ].map(({ label, count, icon: Icon, color, bar }) => {
                    const total = reports?.length ?? 1;
                    const pct = total > 0 ? Math.round((count / total) * 100) : 0;
                    return (
                      <div key={label}>
                        <div className="flex items-center justify-between mb-1.5">
                          <span className={cn("flex items-center gap-2 text-sm font-medium", color)}>
                            <Icon size={14} />
                            {label}
                          </span>
                          <span className="text-sm">
                            <span className="font-semibold">{count}</span>
                            <span className="text-base-content/40 ml-1">({pct}%)</span>
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-base-300 overflow-hidden">
                          <div className={cn("h-full rounded-full", bar)} style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Score trend sparkline */}
        <div className="card bg-base-100 border border-base-300">
          <div className="card-body">
            <div className="flex items-center justify-between mb-4">
              <h2 className="card-title text-base">Score Trend Over Time</h2>
              {reports && reports.filter((r) => r.status === "completed" && r.score != null).length >= 2 && (
                <span className="text-xs text-base-content/40">Last {Math.min(10, reports.filter((r) => r.status === "completed").length)} reports</span>
              )}
            </div>
            {reportsLoading ? (
              <div className="skeleton h-52 rounded-xl" />
            ) : (
              <ScoreSparkline reports={reports ?? []} />
            )}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="card bg-base-100 border border-base-300">
            <div className="card-body">
              <h2 className="card-title text-base mb-4">Reports by Month</h2>
              <ChartPlaceholder label="Bar chart — connects to backend" />
            </div>
          </div>
          <div className="card bg-base-100 border border-base-300">
            <div className="card-body">
              <h2 className="card-title text-base mb-4">Goal Progress</h2>
              <ChartPlaceholder label="Radar chart — connects to backend" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
