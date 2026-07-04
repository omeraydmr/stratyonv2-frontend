"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useCreateReport } from "@/hooks/use-reports";
import { X, Plus } from "lucide-react";

const schema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  tags: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function NewReportModal({ open, onClose }: Props) {
  const { mutate: create, isPending } = useCreateReport();
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = (data: FormData) => {
    setError(null);
    const tags = data.tags
      ? data.tags.split(",").map((t) => t.trim()).filter(Boolean)
      : [];
    create(
      { title: data.title, tags },
      {
        onSuccess: () => {
          reset();
          onClose();
        },
        onError: (err) => {
          setError(err instanceof Error ? err.message : "Failed to create report");
        },
      }
    );
  };

  if (!open) return null;

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-md">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-bold text-lg">New Report</h3>
          <button onClick={onClose} className="btn btn-ghost btn-sm btn-square">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Report Title</legend>
            <input
              {...register("title")}
              type="text"
              placeholder="e.g. Q3 2026 Strategic Review"
              className="input input-bordered w-full"
              autoFocus
            />
            {errors.title && (
              <p className="text-error text-sm mt-1">{errors.title.message}</p>
            )}
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Tags (optional)</legend>
            <input
              {...register("tags")}
              type="text"
              placeholder="quarterly, strategy, risk"
              className="input input-bordered w-full"
            />
            <p className="text-xs text-base-content/40 mt-1">Comma-separated</p>
          </fieldset>

          {error && <div className="alert alert-error text-sm">{error}</div>}

          <div className="modal-action mt-6">
            <button type="button" onClick={onClose} className="btn btn-ghost">
              Cancel
            </button>
            <button type="submit" disabled={isPending} className="btn btn-primary gap-2">
              {isPending ? (
                <span className="loading loading-spinner loading-sm" />
              ) : (
                <Plus size={16} />
              )}
              Create Report
            </button>
          </div>
        </form>
      </div>
      <div className="modal-backdrop" onClick={onClose} />
    </div>
  );
}
