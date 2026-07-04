"use client";

import type { SurveyData } from "@/components/survey/survey-wizard";

const GOAL_LABELS: Record<string, string> = {
  cost_reduction: "Cost Reduction",
  revenue_growth: "Revenue Growth",
  operational_efficiency: "Operational Efficiency",
  risk_management: "Risk Management",
  digital_transformation: "Digital Transformation",
};

interface Props {
  data: SurveyData;
}

export default function ReviewStep({ data }: Props) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-1">Review your information</h2>
      <p className="text-base-content/60 text-sm mb-6">
        Confirm the details below before we set up your firm profile.
      </p>
      <div className="card bg-base-200 p-5 space-y-4">
        <div className="flex justify-between items-center border-b border-base-300 pb-3">
          <span className="text-sm text-base-content/60">Company</span>
          <span className="font-semibold">{data.companyName}</span>
        </div>
        <div className="flex justify-between items-center border-b border-base-300 pb-3">
          <span className="text-sm text-base-content/60">Industry</span>
          <span className="font-semibold capitalize">{data.industry}</span>
        </div>
        <div className="flex justify-between items-center border-b border-base-300 pb-3">
          <span className="text-sm text-base-content/60">Company Size</span>
          <span className="font-semibold">{data.size} employees</span>
        </div>
        <div>
          <span className="text-sm text-base-content/60 block mb-2">Goals</span>
          <div className="flex flex-wrap gap-2">
            {data.goals.map((g) => (
              <span key={g} className="badge badge-primary badge-outline">
                {GOAL_LABELS[g] ?? g}
              </span>
            ))}
          </div>
        </div>
      </div>
      <p className="text-xs text-base-content/50 mt-4 text-center">
        You can update this information later in your account settings.
      </p>
    </div>
  );
}
