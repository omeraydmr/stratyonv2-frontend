"use client";

import type { Industry } from "@/types/firm";

const INDUSTRIES: { value: Industry; label: string; icon: string }[] = [
  { value: "technology", label: "Technology", icon: "💻" },
  { value: "finance", label: "Finance & Banking", icon: "🏦" },
  { value: "healthcare", label: "Healthcare", icon: "🏥" },
  { value: "retail", label: "Retail & E-Commerce", icon: "🛍️" },
  { value: "manufacturing", label: "Manufacturing", icon: "🏭" },
  { value: "consulting", label: "Consulting", icon: "📊" },
  { value: "education", label: "Education", icon: "🎓" },
  { value: "other", label: "Other", icon: "🏢" },
];

interface Props {
  value: Industry | "";
  onChange: (v: Industry) => void;
}

export default function IndustryStep({ value, onChange }: Props) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-1">What industry is your firm in?</h2>
      <p className="text-base-content/60 text-sm mb-6">
        This helps us tailor benchmarks and insights to your sector.
      </p>
      <div className="grid grid-cols-2 gap-3">
        {INDUSTRIES.map((ind) => (
          <button
            key={ind.value}
            type="button"
            onClick={() => onChange(ind.value)}
            className={`btn btn-outline justify-start gap-3 h-auto py-3 ${
              value === ind.value ? "btn-primary" : ""
            }`}
          >
            <span className="text-xl">{ind.icon}</span>
            <span className="text-sm font-medium">{ind.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
