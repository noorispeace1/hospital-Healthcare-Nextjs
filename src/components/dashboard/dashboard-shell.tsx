"use client";

import { Home, Shield } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { useGetMe } from "@/hooks";
import type { UserRole } from "@/types";
import { DashboardSidebar } from "./dashboard-sidebar";

function formatPageTitle(pathname: string): string {
  if (pathname === "/admin") return "Admin Overview";
  if (pathname === "/doctor") return "Doctor Overview";
  const segment = pathname.split("/").filter(Boolean).pop() || "Dashboard";
  return segment
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export default function DashboardShell({
  children,
  role,
}: {
  children: ReactNode;
  role: UserRole;
}) {
  const pathname = usePathname();
  const { data: meRes } = useGetMe();
  const user = meRes?.data;
  const displayRole = user?.role || role;
  const initials = (user?.name || user?.email || "U")
    .split(" ")
    .map((part: string) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="dashboard-theme min-h-screen w-full overflow-x-hidden bg-[#071a2b] text-slate-100">
      <SidebarProvider>
        <DashboardSidebar role={role} />
        <SidebarInset className="min-h-screen min-w-0 bg-[#071a2b] text-slate-100">
          <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#091d31]/95 px-3 backdrop-blur-md sm:gap-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <SidebarTrigger className="-ml-1 shrink-0 rounded-lg text-slate-200 hover:bg-white/10 hover:text-white" />
              <div className="h-5 w-px shrink-0 bg-white/10" />
              <div className="min-w-0">
                <h2 className="truncate text-sm font-bold leading-tight text-white">
                  {formatPageTitle(pathname)}
                </h2>
                <p className="hidden truncate text-[11px] text-slate-400 sm:block">
                  Sync Healthcare Management Console
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#0d263e] px-2.5 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-[#14b8a6]/50 hover:text-white sm:px-3"
              >
                <Home className="h-3.5 w-3.5 shrink-0 text-[#14b8a6]" />
                <span className="hidden sm:inline">Site Home</span>
              </Link>

              <div className="flex items-center gap-2.5 border-l border-white/10 pl-2 sm:pl-3">
                <div className="hidden text-right md:block">
                  <div className="max-w-[160px] truncate text-xs font-bold leading-tight text-white">
                    {user?.name || "User"}
                  </div>
                  <div className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#14b8a6]">
                    <Shield className="h-2.5 w-2.5" />
                    <span>{displayRole}</span>
                  </div>
                </div>
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#0284c7] to-[#0d9488] text-xs font-bold text-white shadow-md shadow-[#0284c7]/25">
                  {initials}
                </div>
              </div>
            </div>
          </header>

          <main className="min-w-0 flex-1 bg-[#071a2b]">{children}</main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
