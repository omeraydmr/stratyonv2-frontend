"use client";

import { useFirmMetrics } from "@/hooks/use-firm";
import { useReports } from "@/hooks/use-reports";
import { TrendingUp, TrendingDown, Minus, FileText, CheckCircle, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatPillProps {
  label: string;
  value: string | number;
  icon: React.ElementType;
  color?: string;
  loading?: boolean;
}

function StatPill({ label, value, icon: Icon, color = "text-base-content", loading }: StatPillProps) {
  return (
    <div className="flex items-center gap-2.5 px-4 py-2.5 bg-base-100 border border-base-300 rounded-xl">
      <Icon size={15} className={cn("shrink-0", color)} />
      <div>
        {loading ? (
          <div className="skeleton h-4 w-12 rounded" />
        ) : (
          <p className={cn("text-sm font-bold leading-tight", color)}>{value}</p>
        )}
        <p className="text-xs text-base-content/40">{label}</p>
      </div>
    </div>
  );
}

export default function DashboardStats() {
  const { data: metrics, isLoading: mLoading } = useFirmMetrics();
  const { data: reports, isLoading: rLoading } = useReports();

  const completed = reports?.filter((r) => r.status === "completed").length ?? 0;
  const inProgress = reports?.filter((r) => r.status === "in_progress").length ?? 0;

  const TrendIcon =
    metrics?.trend === "up" ? TrendingUp
    : metrics?.trend === "down" ? TrendingDown
    : Minus;

  const trendColor =
    metrics?.trend === "up" ? "text-success"
    : metrics?.trend === "down" ? "text-error"
    : "text-base-content/50";

  return (
    <div className="flex flex-wrap gap-2 shrink-0">
      <StatPill
        label="Overall score"
        value={metrics ? `${metrics.overallScore}/100` : "—"}
        icon={TrendIcon}
        color={trendColor}
        loading={mLoading}
      />
      <StatPill
        label="Trend"
        value={metrics ? `${metrics.trend === "up" ? "+" : metrics.trend === "down" ? "-" : ""}${metrics.trendPercent}%` : "—"}
        icon={TrendIcon}
        color={trendColor}
        loading={mLoading}
      />
      <StatPill
        label="Completed"
        value={completed}
        icon={CheckCircle}
        color="text-success"
        loading={rLoading}
      />
      {inProgress > 0 && (
        <StatPill
          label="In progress"
          value={inProgress}
          icon={Loader2}
          color="text-warning"
          loading={rLoading}
        />
      )}
      <StatPill
        label="Total reports"
        value={reports?.length ?? "—"}
        icon={FileText}
        loading={rLoading}
      />
    </div>
  );
}
