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
    <SidebarProvider>
      <DashboardSidebar role={role} />
      <SidebarInset className="bg-slate-50/70 dark:bg-zinc-950 min-h-screen">
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-zinc-200/80 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <SidebarTrigger className="-ml-1 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg" />
            <div className="h-5 w-px bg-zinc-200 dark:bg-zinc-800" />
            <div>
              <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-50 leading-tight">
                {formatPageTitle(pathname)}
              </h2>
              <p className="text-[11px] text-zinc-500 hidden sm:block">
                Sync Healthcare Management Console
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Site Home</span>
            </Link>

            <div className="flex items-center gap-2.5 pl-3 border-l border-zinc-200 dark:border-zinc-800">
              <div className="text-right hidden md:block">
                <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100 leading-tight">
                  {user?.name || "User"}
                </div>
                <div className="inline-flex items-center gap-1 text-[10px] font-semibold text-blue-600 dark:text-blue-400">
                  <Shield className="w-2.5 h-2.5" />
                  <span>{displayRole}</span>
                </div>
              </div>
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center shadow-sm">
                {initials}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
