import type { AuthUser, RegisterPayload } from "@/types/auth";
import type { Firm, FirmMetrics, CreateFirmPayload } from "@/types/firm";
import type { Report, ReportDetail, CreateReportPayload } from "@/types/report";
import type { ChatMessage, SendMessagePayload } from "@/types/chatbot";
import reportsData from "./data/reports.json";
import firmData from "./data/firm.json";
import chatbotData from "./data/chatbot.json";
import reportDetailsData from "./data/report-details.json";

const delay = (ms = 400) => new Promise((r) => setTimeout(r, ms));

let mockMessages: ChatMessage[] = chatbotData as ChatMessage[];
let mockReports: Report[] = reportsData as Report[];

function deterministicScore(id: string): number {
  const hash = id.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return 60 + (hash % 36);
}

function progressReport(report: Report): Report {
  if (report.status !== "pending" && report.status !== "in_progress") return report;
  const elapsed = Date.now() - new Date(report.createdAt).getTime();

  if (elapsed > 15000) {
    const completed: Report = {
      ...report,
      status: "completed",
      score: deterministicScore(report.id),
      completedAt: new Date().toISOString(),
      summary:
        "Strategic analysis complete. Key growth opportunities have been identified across multiple business segments with actionable recommendations.",
    };
    const idx = mockReports.findIndex((r) => r.id === report.id);
    if (idx >= 0) mockReports[idx] = completed;
    return completed;
  }

  if (elapsed > 5000) {
    const inProgress: Report = { ...report, status: "in_progress" };
    const idx = mockReports.findIndex((r) => r.id === report.id);
    if (idx >= 0) mockReports[idx] = inProgress;
    return inProgress;
  }

  return report;
}

export const mockAuth = {
  async register(payload: RegisterPayload): Promise<AuthUser> {
    await delay();
    return {
      id: "user_001",
      email: payload.email,
      companyName: payload.companyName,
      token: "mock_token_xyz",
    };
  },

  async login(email: string): Promise<AuthUser> {
    await delay();
    return {
      id: "user_001",
      email,
      companyName: "Acme Technologies Inc.",
      firmId: "firm_001",
      token: "mock_token_xyz",
    };
  },
};

export const mockFirms = {
  async getFirm(): Promise<Firm> {
    await delay();
    return firmData.firm as Firm;
  },

  async getMetrics(): Promise<FirmMetrics> {
    await delay();
    return firmData.metrics as FirmMetrics;
  },

  async createFirm(payload: CreateFirmPayload): Promise<Firm> {
    await delay(600);
    return {
      id: "firm_new",
      ...payload,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  },

  async updateFirm(payload: Partial<CreateFirmPayload>): Promise<Firm> {
    await delay(500);
    const current = firmData.firm as Firm;
    return { ...current, ...payload, updatedAt: new Date().toISOString() };
  },
};

export const mockReportsHandlers = {
  async list(): Promise<Report[]> {
    await delay();
    return mockReports.map(progressReport);
  },

  async get(id: string): Promise<Report> {
    await delay();
    const report = mockReports.find((r) => r.id === id);
    if (!report) throw new Error("Report not found");
    return progressReport(report);
  },

  async getDetail(id: string): Promise<ReportDetail | null> {
    await delay(300);
    const details = reportDetailsData as Record<string, ReportDetail>;
    return details[id] ?? null;
  },

  async create(payload: CreateReportPayload): Promise<Report> {
    await delay(600);
    const newReport: Report = {
      id: `rpt_${Date.now()}`,
      firmId: "firm_001",
      title: payload.title,
      status: "pending",
      createdAt: new Date().toISOString(),
      tags: payload.tags ?? [],
    };
    mockReports = [newReport, ...mockReports];
    return newReport;
  },
};

export const mockChatbot = {
  async getHistory(): Promise<ChatMessage[]> {
    await delay();
    return mockMessages;
  },

  async sendMessage(payload: SendMessagePayload): Promise<ChatMessage> {
    await delay(800);
    const userMsg: ChatMessage = {
      id: `msg_${Date.now()}_u`,
      role: "user",
      content: payload.content,
      createdAt: new Date().toISOString(),
    };
    const assistantMsg: ChatMessage = {
      id: `msg_${Date.now()}_a`,
      role: "assistant",
      content: `I've reviewed your question about "${payload.content}". Based on your firm's latest data, I recommend focusing on the areas highlighted in your most recent report. Would you like me to provide specific metrics or action items?`,
      createdAt: new Date().toISOString(),
    };
    mockMessages = [...mockMessages, userMsg, assistantMsg];
    return assistantMsg;
  },
};
