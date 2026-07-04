import ReportList from "@/components/layout/report-list";
import FirmResults from "@/components/layout/firm-results";
import ChatbotCard from "@/components/layout/chatbot-card";
import DashboardStats from "@/components/layout/dashboard-stats";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Dashboard — Stratyon" };

export default function DashboardPage() {
  return (
    <div className="flex-1 flex flex-col gap-4 p-4 overflow-hidden">
      {/* Page header */}
      <div className="flex items-start justify-between shrink-0 flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold">Dashboard</h1>
          <p className="text-base-content/50 text-sm">Your firm&apos;s strategic overview</p>
        </div>
        <DashboardStats />
      </div>

      {/* Two-column layout: left half = stacked panels, right half = chatbot */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4 overflow-hidden min-h-0">
        {/* Left: Reports + Firm Results stacked */}
        <div className="grid grid-rows-[1fr_1fr] gap-4 overflow-hidden min-h-0">
          <ReportList />
          <FirmResults />
        </div>

        {/* Right: Chatbot full height — hidden on mobile, visible on lg+ */}
        <div className="hidden lg:block overflow-hidden min-h-0">
          <ChatbotCard />
        </div>
      </div>
    </div>
  );
}
