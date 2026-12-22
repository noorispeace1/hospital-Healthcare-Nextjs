"use client";

import { Home, Menu, Shield } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import Logo from "@/assets/svg/Logo";
import PortalSlideSidebar from "@/components/layout/public/PortalSlideSidebar";
import { useGetMe } from "@/hooks";
import type { UserRole } from "@/types";

function formatPageTitle(pathname: string): string {
  if (pathname === "/admin") return "Portal Overview";
  if (pathname === "/doctor") return "Portal Overview";
  const segment = pathname.split("/").filter(Boolean).pop() || "Portal";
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
  const displayRole = (user?.role || role).replace("_", " ");
  const initials = (user?.name || user?.email || "U")
    .split(" ")
    .map((part: string) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const openPortalMenu = () => {
    window.dispatchEvent(new Event("open-portal-sidebar"));
  };

  return (
    <div className="dashboard-theme min-h-screen w-full overflow-x-hidden bg-[#071a2b] text-slate-100">
      {/* Single Unified Slide-out Portal Sidebar (shared with website) */}
      <PortalSlideSidebar />

      {/* Unified Full-Width Deep Navy Header */}
      <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between gap-3 border-b border-white/10 bg-[#071a2b]/95 px-3 backdrop-blur-md sm:gap-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={openPortalMenu}
            aria-label="Open Portal Menu"
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-[#0d263e] text-slate-200 transition-colors hover:border-[#14b8a6]/60 hover:text-white"
          >
            <Menu className="h-4 w-4" />
          </button>

          <Link
            href="/"
            className="hidden shrink-0 items-center gap-2 sm:flex"
          >
            <Logo />
          </Link>

          <div className="hidden h-5 w-px shrink-0 bg-white/10 sm:block" />

          <div className="min-w-0">
            <h2 className="truncate text-sm font-bold leading-tight text-white">
              {formatPageTitle(pathname)}
            </h2>
            <p className="hidden truncate text-[11px] text-slate-400 sm:block">
              Sync Healthcare Unified Portal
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

          <button
            type="button"
            onClick={openPortalMenu}
            className="flex cursor-pointer items-center gap-2.5 border-l border-white/10 pl-2 transition-opacity hover:opacity-90 sm:pl-3"
          >
            <div className="hidden text-right md:block">
              <div className="max-w-[160px] truncate text-xs font-bold leading-tight text-white">
                {user?.name || "User"}
              </div>
              <div className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase text-[#14b8a6]">
                <Shield className="h-2.5 w-2.5" />
                <span>{displayRole}</span>
              </div>
            </div>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-[#0284c7] to-[#0d9488] text-xs font-bold text-white ring-2 ring-[#14b8a6]/40">
              {user?.imageUrl ? (
                // biome-ignore lint/a11y/useAltText: user avatar
                // biome-ignore lint/performance/noImgElement: dynamic avatar
                <img
                  src={user.imageUrl}
                  className="h-full w-full object-cover"
                />
              ) : (
                initials
              )}
            </div>
          </button>
        </div>
      </header>

      {/* Main Content Area — unified #071a2b background across all devices */}
      <main className="min-h-[calc(100vh-4rem)] w-full min-w-0 bg-[#071a2b] pl-6 sm:pl-0">
        {children}
      </main>
    </div>
  );
}
