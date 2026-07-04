"use client";

import { useFirmMetrics } from "@/hooks/use-firm";
import { TrendingUp, TrendingDown, Minus, BarChart2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { KPI } from "@/types/firm";

function KpiCard({ kpi }: { kpi: KPI }) {
  const statusColor = {
    good: "text-success",
    warning: "text-warning",
    critical: "text-error",
  }[kpi.status];

  return (
    <div className="card bg-base-200 p-4">
      <p className="text-xs text-base-content/50 mb-1">{kpi.label}</p>
      <p className={cn("text-2xl font-bold", statusColor)}>
        {kpi.value}{kpi.unit}
      </p>
      {kpi.change !== null && kpi.change !== undefined && (
        <p className={cn("text-xs mt-1 flex items-center gap-1", kpi.change >= 0 ? "text-success" : "text-error")}>
          {kpi.change >= 0 ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
          {kpi.change >= 0 ? "+" : ""}{kpi.change}% vs last period
        </p>
      )}
    </div>
  );
}

export default function FirmResults() {
  const { data: metrics, isLoading } = useFirmMetrics();

  const TrendIcon = metrics?.trend === "up"
    ? TrendingUp
    : metrics?.trend === "down"
    ? TrendingDown
    : Minus;

  return (
    <div className="card bg-base-100 h-full flex flex-col border border-base-300">
      <div className="flex items-center justify-between px-5 py-4 border-b border-base-300">
        <div className="flex items-center gap-2">
          <BarChart2 size={16} className="text-primary" />
          <h2 className="font-semibold text-sm">Firm Overview</h2>
        </div>
        {metrics && (
          <div className={cn("flex items-center gap-1 text-xs font-medium",
            metrics.trend === "up" ? "text-success" : metrics.trend === "down" ? "text-error" : "text-base-content/50"
          )}>
            <TrendIcon size={14} />
            {metrics.trend === "up" ? "+" : metrics.trend === "down" ? "-" : ""}{metrics.trendPercent}%
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        {isLoading ? (
          <div className="grid grid-cols-2 gap-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="skeleton h-20 rounded-lg" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {metrics?.kpis.map((kpi) => (
              <KpiCard key={kpi.label} kpi={kpi} />
            ))}
          </div>
        )}

        {/* Chart placeholder */}
        <div className="mt-4 rounded-lg bg-base-200 h-28 flex items-center justify-center text-base-content/30 text-xs border border-dashed border-base-300">
          Performance chart — coming soon
        </div>
      </div>
    </div>
  );
}
