import RegisterForm from "@/components/auth/register-form";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Create Account — Stratyon" };

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
      <div className="card bg-base-100 shadow-xl w-full max-w-md">
        <div className="card-body gap-6">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4">
              <span className="text-primary text-2xl font-bold">S</span>
            </div>
            <h1 className="text-2xl font-bold">Get started with Stratyon</h1>
            <p className="text-base-content/60 mt-1 text-sm">
              Create your account to unlock strategic insights for your firm.
            </p>
          </div>
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}
