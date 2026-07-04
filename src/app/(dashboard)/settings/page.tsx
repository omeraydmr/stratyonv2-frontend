"use client";

import { useState } from "react";
import { useFirm } from "@/hooks/use-firm";
import { useRouter } from "next/navigation";
import { Building2, User, Bell, LogOut } from "lucide-react";
import EditFirmModal from "@/components/settings/edit-firm-modal";

const INDUSTRY_LABELS: Record<string, string> = {
  technology: "Technology",
  finance: "Finance & Banking",
  healthcare: "Healthcare",
  retail: "Retail & E-Commerce",
  manufacturing: "Manufacturing",
  consulting: "Consulting",
  education: "Education",
  other: "Other",
};

const GOAL_LABELS: Record<string, string> = {
  cost_reduction: "Cost Reduction",
  revenue_growth: "Revenue Growth",
  operational_efficiency: "Operational Efficiency",
  risk_management: "Risk Management",
  digital_transformation: "Digital Transformation",
};

function Section({ title, children }: { title: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="card bg-base-100 border border-base-300">
      <div className="card-body">
        <h2 className="card-title text-base mb-4">{title}</h2>
        {children}
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-base-200 last:border-0">
      <span className="text-sm text-base-content/60">{label}</span>
      <span className="text-sm font-medium">{value}</span>
    </div>
  );
}

export default function SettingsPage() {
  const { data: firm, isLoading } = useFirm();
  const router = useRouter();
  const [editFirmOpen, setEditFirmOpen] = useState(false);

  const handleLogout = () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem("auth_token");
      localStorage.removeItem("auth_user");
    }
    router.replace("/login");
  };

  const user =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("auth_user") ?? "{}")
      : {};

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="text-xl font-bold">Settings</h1>
          <p className="text-base-content/50 text-sm mt-1">Manage your account and firm profile.</p>
        </div>

        {/* Account */}
        <Section title={<><User size={16} className="mr-2 inline-block" />Account</>}>
          <Row label="Email" value={user?.email ?? "—"} />
          <Row label="Company" value={user?.companyName ?? "—"} />
          <Row
            label="Password"
            value={
              <button className="btn btn-ghost btn-xs">Change password</button>
            }
          />
        </Section>

        {/* Firm profile */}
        <Section title={<><Building2 size={16} className="mr-2 inline-block" />Firm Profile</>}>
          {isLoading ? (
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="skeleton h-8 w-full rounded" />
              ))}
            </div>
          ) : (
            <>
              <Row label="Company name" value={firm?.name ?? "—"} />
              <Row label="Industry" value={INDUSTRY_LABELS[firm?.industry ?? ""] ?? "—"} />
              <Row label="Company size" value={firm?.size ? `${firm.size} employees` : "—"} />
              <Row
                label="Goals"
                value={
                  <div className="flex flex-wrap gap-1 justify-end">
                    {firm?.goals.map((g) => (
                      <span key={g} className="badge badge-primary badge-outline badge-xs">
                        {GOAL_LABELS[g] ?? g}
                      </span>
                    ))}
                  </div>
                }
              />
              <div className="pt-3">
                <button onClick={() => setEditFirmOpen(true)} className="btn btn-ghost btn-sm">
                  Edit firm profile
                </button>
              </div>
            </>
          )}
        </Section>

        {/* Notifications */}
        <Section title={<><Bell size={16} className="mr-2 inline-block" />Notifications</>}>
          <div className="flex items-center justify-between py-3 border-b border-base-200">
            <div>
              <p className="text-sm font-medium">Report completed</p>
              <p className="text-xs text-base-content/50">Get notified when a report finishes</p>
            </div>
            <input type="checkbox" defaultChecked className="toggle toggle-primary toggle-sm" />
          </div>
          <div className="flex items-center justify-between py-3">
            <div>
              <p className="text-sm font-medium">Weekly digest</p>
              <p className="text-xs text-base-content/50">Summary of your firm&apos;s performance</p>
            </div>
            <input type="checkbox" className="toggle toggle-primary toggle-sm" />
          </div>
        </Section>

        {/* Danger zone */}
        <div className="card bg-base-100 border border-error/20">
          <div className="card-body">
            <h2 className="card-title text-base text-error">
              <LogOut size={16} />
              Sign Out
            </h2>
            <p className="text-sm text-base-content/60 mb-4">
              You will be redirected to the login page.
            </p>
            <button onClick={handleLogout} className="btn btn-error btn-outline btn-sm w-fit">
              Sign out of Stratyon
            </button>
          </div>
        </div>
      </div>

      <EditFirmModal open={editFirmOpen} onClose={() => setEditFirmOpen(false)} />
    </div>
  );
}
