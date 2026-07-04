"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getFirm, getFirmMetrics, updateFirm } from "@/services/firms";
import { toast } from "@/store/toast-store";
import type { CreateFirmPayload } from "@/types/firm";

export function useFirm() {
  return useQuery({
    queryKey: ["firm"],
    queryFn: getFirm,
  });
}

export function useFirmMetrics() {
  return useQuery({
    queryKey: ["firm-metrics"],
    queryFn: getFirmMetrics,
  });
}

export function useUpdateFirm() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: Partial<CreateFirmPayload>) => updateFirm(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["firm"] });
      toast.success("Firm profile updated.");
    },
    onError: () => toast.error("Failed to update firm profile."),
  });
}
