"use client";

import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { X } from "lucide-react";
import { useFirm, useUpdateFirm } from "@/hooks/use-firm";
import type { Industry, CompanySize, Goal } from "@/types/firm";

const INDUSTRIES: { value: Industry; label: string }[] = [
  { value: "technology", label: "Technology" },
  { value: "finance", label: "Finance & Banking" },
  { value: "healthcare", label: "Healthcare" },
  { value: "retail", label: "Retail & E-Commerce" },
  { value: "manufacturing", label: "Manufacturing" },
  { value: "consulting", label: "Consulting" },
  { value: "education", label: "Education" },
  { value: "other", label: "Other" },
];

const SIZES: CompanySize[] = ["1-10", "11-50", "51-200", "201-1000", "1000+"];

const GOALS: { value: Goal; label: string }[] = [
  { value: "cost_reduction", label: "Cost Reduction" },
  { value: "revenue_growth", label: "Revenue Growth" },
  { value: "operational_efficiency", label: "Operational Efficiency" },
  { value: "risk_management", label: "Risk Management" },
  { value: "digital_transformation", label: "Digital Transformation" },
];

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  industry: z.enum(["technology", "finance", "healthcare", "retail", "manufacturing", "consulting", "education", "other"] as const),
  size: z.enum(["1-10", "11-50", "51-200", "201-1000", "1000+"] as const),
  goals: z.array(z.string()).min(1, "Select at least one goal"),
});

type FormData = z.infer<typeof schema>;

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function EditFirmModal({ open, onClose }: Props) {
  const { data: firm } = useFirm();
  const { mutate: update, isPending } = useUpdateFirm();
  const [serverError, setServerError] = useState<string | null>(null);

  const { register, handleSubmit, reset, control, formState: { errors } } =
    useForm<FormData>({ resolver: zodResolver(schema) });

  useEffect(() => {
    if (firm && open) {
      reset({ name: firm.name, industry: firm.industry, size: firm.size, goals: firm.goals });
    }
  }, [firm, open, reset]);

  const onSubmit = (data: FormData) => {
    setServerError(null);
    update(
      { name: data.name, industry: data.industry as Industry, size: data.size as CompanySize, goals: data.goals as Goal[] },
      {
        onSuccess: onClose,
        onError: (err) => setServerError(err instanceof Error ? err.message : "Update failed"),
      }
    );
  };

  if (!open) return null;

  return (
    <div className="modal modal-open">
      <div className="modal-box max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-bold text-lg">Edit Firm Profile</h3>
          <button onClick={onClose} className="btn btn-ghost btn-sm btn-square">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Company Name</legend>
            <input {...register("name")} type="text" className="input input-bordered w-full" />
            {errors.name && <p className="text-error text-sm mt-1">{errors.name.message}</p>}
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Industry</legend>
            <select {...register("industry")} className="select select-bordered w-full">
              {INDUSTRIES.map((i) => (
                <option key={i.value} value={i.value}>{i.label}</option>
              ))}
            </select>
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Company Size</legend>
            <select {...register("size")} className="select select-bordered w-full">
              {SIZES.map((s) => (
                <option key={s} value={s}>{s} employees</option>
              ))}
            </select>
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend">Goals</legend>
            <Controller
              name="goals"
              control={control}
              render={({ field }) => (
                <div className="flex flex-col gap-2">
                  {GOALS.map((g) => (
                    <label key={g.value} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        className="checkbox checkbox-primary checkbox-sm"
                        checked={field.value?.includes(g.value) ?? false}
                        onChange={(e) => {
                          const current = field.value ?? [];
                          field.onChange(
                            e.target.checked
                              ? [...current, g.value]
                              : current.filter((v) => v !== g.value)
                          );
                        }}
                      />
                      <span className="text-sm">{g.label}</span>
                    </label>
                  ))}
                </div>
              )}
            />
            {errors.goals && <p className="text-error text-sm mt-1">{errors.goals.message}</p>}
          </fieldset>

          {serverError && <div className="alert alert-error text-sm">{serverError}</div>}

          <div className="modal-action mt-6">
            <button type="button" onClick={onClose} className="btn btn-ghost">Cancel</button>
            <button type="submit" disabled={isPending} className="btn btn-primary">
              {isPending ? <span className="loading loading-spinner loading-sm" /> : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
      <div className="modal-backdrop" onClick={onClose} />
    </div>
  );
}
