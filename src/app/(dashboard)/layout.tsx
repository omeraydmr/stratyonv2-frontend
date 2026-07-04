import AppShell from "@/components/layout/app-shell";
import AuthGuard from "@/components/auth/auth-guard";
import CommandPalette from "@/components/ui/command-palette";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <AppShell>{children}</AppShell>
      <CommandPalette />
    </AuthGuard>
  );
}
