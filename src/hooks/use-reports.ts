"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { listReports, createReport, getReport } from "@/services/reports";
import { toast } from "@/store/toast-store";
import type { CreateReportPayload } from "@/types/report";

export function useReports() {
  return useQuery({
    queryKey: ["reports"],
    queryFn: listReports,
    refetchInterval: (query) => {
      const data = query.state.data;
      if (!data) return false;
      const hasActive = data.some(
        (r) => r.status === "pending" || r.status === "in_progress"
      );
      return hasActive ? 5000 : false;
    },
  });
}

export function useReport(id: string) {
  return useQuery({
    queryKey: ["report", id],
    queryFn: () => getReport(id),
    refetchInterval: (query) => {
      const status = query.state.data?.status;
      return status === "pending" || status === "in_progress" ? 5000 : false;
    },
  });
}

export function useCreateReport() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateReportPayload) => createReport(payload),
    onSuccess: (report) => {
      queryClient.invalidateQueries({ queryKey: ["reports"] });
      toast.success(`Report "${report.title}" created successfully.`);
    },
    onError: () => toast.error("Failed to create report. Please try again."),
  });
}
