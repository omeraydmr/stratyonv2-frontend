import SurveyWizard from "@/components/survey/survey-wizard";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Firm Setup — Stratyon" };

export default function SurveyPage() {
  return <SurveyWizard />;
}
