import type { ReactNode } from "react";
import RoleGuard from "@/components/auth/role-guard";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <RoleGuard roles={["SUPER_ADMIN", "ADMIN", "DOCTOR"]}>{children}</RoleGuard>
  );
}
