"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import IndustryStep from "./steps/industry-step";
import SizeStep from "./steps/size-step";
import GoalsStep from "./steps/goals-step";
import ReviewStep from "./steps/review-step";
import { createFirm } from "@/services/firms";
import type { Industry, CompanySize, Goal } from "@/types/firm";

export interface SurveyData {
  companyName: string;
  industry: Industry | "";
  size: CompanySize | "";
  goals: Goal[];
}

const STEPS = ["Industry", "Company Size", "Goals", "Review"];

export default function SurveyWizard() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const storedUser =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("auth_user") ?? "{}")
      : {};

  const [data, setData] = useState<SurveyData>({
    companyName: storedUser?.companyName ?? "",
    industry: "",
    size: "",
    goals: [],
  });

  const canNext = () => {
    if (step === 0) return data.industry !== "";
    if (step === 1) return data.size !== "";
    if (step === 2) return data.goals.length > 0;
    return true;
  };

  const handleNext = () => {
    if (step < STEPS.length - 1) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleSubmit = async () => {
    if (!data.industry || !data.size) return;
    setSubmitting(true);
    setError(null);
    try {
      await createFirm({
        name: data.companyName,
        industry: data.industry,
        size: data.size,
        goals: data.goals,
      });
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Setup failed");
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
      <div className="card bg-base-100 shadow-xl w-full max-w-lg">
        <div className="card-body gap-6">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-xl font-bold">Set up your firm profile</h1>
            <p className="text-base-content/60 text-sm mt-1">
              Step {step + 1} of {STEPS.length}
            </p>
          </div>

          {/* Progress */}
          <div className="flex gap-2">
            {STEPS.map((s, i) => (
              <div key={s} className="flex-1">
                <div
                  className={`h-1.5 rounded-full transition-all ${
                    i <= step ? "bg-primary" : "bg-base-300"
                  }`}
                />
                <p className={`text-xs mt-1 text-center ${i === step ? "text-primary font-medium" : "text-base-content/40"}`}>
                  {s}
                </p>
              </div>
            ))}
          </div>

          {/* Step content */}
          <div className="min-h-[320px]">
            {step === 0 && (
              <IndustryStep
                value={data.industry}
                onChange={(v) => setData({ ...data, industry: v })}
              />
            )}
            {step === 1 && (
              <SizeStep
                value={data.size}
                onChange={(v) => setData({ ...data, size: v })}
              />
            )}
            {step === 2 && (
              <GoalsStep
                value={data.goals}
                onChange={(v) => setData({ ...data, goals: v })}
              />
            )}
            {step === 3 && <ReviewStep data={data} />}
          </div>

          {error && <div className="alert alert-error text-sm">{error}</div>}

          {/* Navigation */}
          <div className="flex gap-3">
            {step > 0 && (
              <button
                type="button"
                onClick={handleBack}
                className="btn btn-ghost flex-1"
              >
                Back
              </button>
            )}
            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                disabled={!canNext()}
                className="btn btn-primary flex-1"
              >
                Continue
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                className="btn btn-primary flex-1"
              >
                {submitting ? (
                  <span className="loading loading-spinner loading-sm" />
                ) : (
                  "Launch my workspace"
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
