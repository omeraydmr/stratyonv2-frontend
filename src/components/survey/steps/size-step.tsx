"use client";

import type { CompanySize } from "@/types/firm";

const SIZES: { value: CompanySize; label: string; desc: string }[] = [
  { value: "1-10", label: "1–10", desc: "Startup" },
  { value: "11-50", label: "11–50", desc: "Small" },
  { value: "51-200", label: "51–200", desc: "Mid-size" },
  { value: "201-1000", label: "201–1,000", desc: "Enterprise" },
  { value: "1000+", label: "1,000+", desc: "Large Enterprise" },
];

interface Props {
  value: CompanySize | "";
  onChange: (v: CompanySize) => void;
}

export default function SizeStep({ value, onChange }: Props) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-1">How large is your firm?</h2>
      <p className="text-base-content/60 text-sm mb-6">
        Measured by number of full-time employees.
      </p>
      <div className="flex flex-col gap-3">
        {SIZES.map((s) => (
          <button
            key={s.value}
            type="button"
            onClick={() => onChange(s.value)}
            className={`btn btn-outline justify-between h-auto py-3 px-5 ${
              value === s.value ? "btn-primary" : ""
            }`}
          >
            <span className="font-semibold">{s.label} employees</span>
            <span className="badge badge-ghost">{s.desc}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
