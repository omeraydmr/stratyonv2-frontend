"use client";

import type { Goal } from "@/types/firm";

const GOALS: { value: Goal; label: string; desc: string }[] = [
  { value: "cost_reduction", label: "Cost Reduction", desc: "Optimize spending and reduce waste" },
  { value: "revenue_growth", label: "Revenue Growth", desc: "Expand market share and increase sales" },
  { value: "operational_efficiency", label: "Operational Efficiency", desc: "Streamline processes and workflows" },
  { value: "risk_management", label: "Risk Management", desc: "Identify and mitigate business risks" },
  { value: "digital_transformation", label: "Digital Transformation", desc: "Modernize with technology" },
];

interface Props {
  value: Goal[];
  onChange: (v: Goal[]) => void;
}

export default function GoalsStep({ value, onChange }: Props) {
  const toggle = (goal: Goal) => {
    onChange(
      value.includes(goal) ? value.filter((g) => g !== goal) : [...value, goal]
    );
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-1">What are your primary goals?</h2>
      <p className="text-base-content/60 text-sm mb-6">
        Select all that apply — we&apos;ll focus your reports on what matters most.
      </p>
      <div className="flex flex-col gap-3">
        {GOALS.map((g) => {
          const selected = value.includes(g.value);
          return (
            <button
              key={g.value}
              type="button"
              onClick={() => toggle(g.value)}
              className={`btn btn-outline justify-start h-auto py-3 px-5 gap-4 ${
                selected ? "btn-primary" : ""
              }`}
            >
              <span
                className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 ${
                  selected ? "border-primary-content bg-primary-content/20" : "border-current"
                }`}
              >
                {selected && <span className="text-xs">✓</span>}
              </span>
              <div className="text-left">
                <div className="font-medium text-sm">{g.label}</div>
                <div className="text-xs opacity-70">{g.desc}</div>
              </div>
            </button>
          );
        })}
      </div>
      {value.length === 0 && (
        <p className="text-warning text-xs mt-3">Select at least one goal to continue.</p>
      )}
    </div>
  );
}
