"use client";

import { useQueryClient } from "@tanstack/react-query";
import {
  Calendar,
  CalendarCheck,
  Clock,
  CreditCard,
  Home,
  LayoutDashboard,
  LogOut,
  ShieldCheck,
  Stethoscope,
  UserCheck,
  UserCog,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import Logo from "@/assets/svg/Logo";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { toast } from "@/components/ui/toast";
import { useGetMe, useLogout } from "@/hooks";
import { adminRoutes, doctorRoutes, patientRoutes } from "@/routes";
import type { UserRole } from "@/types";
import type { SidebarItems } from "@/types/sidebar.type";

const sidebarRoutes: Partial<Record<UserRole, SidebarItems>> = {
  SUPER_ADMIN: adminRoutes,
  ADMIN: adminRoutes,
  DOCTOR: doctorRoutes,
  PATIENT: patientRoutes,
};

function getRouteIcon(url: string) {
  if (url === "/admin" || url === "/doctor") return LayoutDashboard;
  if (url.includes("approve-doctor")) return UserCheck;
  if (url.includes("/doctors")) return Stethoscope;
  if (url.includes("appointments")) return CalendarCheck;
  if (url.includes("payments")) return CreditCard;
  if (url.includes("schedules")) return Clock;
  if (url.includes("profile")) return UserCog;
  return Calendar;
}

export function DashboardSidebar({ role }: { role: UserRole }) {
  const pathname = usePathname();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { data: meRes } = useGetMe();
  const { mutate: logout, isPending: isLoggingOut } = useLogout();

  const actualRole = (meRes?.data?.role as UserRole | undefined) || role;
  const routes: SidebarItems = sidebarRoutes[actualRole] || [];

  const roleBadgeLabel =
    actualRole === "SUPER_ADMIN"
      ? "Super Admin"
      : actualRole === "ADMIN"
        ? "Admin Portal"
        : "Doctor Portal";

  const roleBadgeColor =
    actualRole === "SUPER_ADMIN"
      ? "bg-purple-100 text-purple-700 dark:bg-purple-950/70 dark:text-purple-300 border-purple-200 dark:border-purple-800"
      : actualRole === "ADMIN"
        ? "bg-blue-100 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300 border-blue-200 dark:border-blue-800"
        : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800";

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => {
        toast.add({
          title: "Logged Out",
          description: "You have been safely logged out.",
          type: "success",
        });
        queryClient.removeQueries({ queryKey: ["user"] });
        router.push("/");
        router.refresh();
      },
      onError: () => {
        toast.add({
          title: "Logout Failed",
          description: "Something went wrong while logging out.",
          type: "error",
        });
      },
    });
  };

  return (
    <Sidebar className="border-r border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-950">
      <SidebarHeader className="p-4 border-b border-zinc-100 dark:border-zinc-800/80">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="p-1.5 rounded-xl bg-gradient-to-br from-blue-600/10 to-cyan-500/10 border border-blue-500/20 group-hover:scale-105 transition-transform">
            <Logo />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1 leading-none">
              <span className="text-base font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Sync
              </span>
              <span className="text-base font-bold text-zinc-900 dark:text-zinc-50">
                Healthcare
              </span>
            </div>
            <span
              className={`mt-1.5 inline-flex items-center gap-1 w-fit px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full border ${roleBadgeColor}`}
            >
              <ShieldCheck className="w-3 h-3" />
              {roleBadgeLabel}
            </span>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-2 py-3 space-y-2">
        {routes.map((group) => (
          <SidebarGroup key={group.title} className="px-1">
            <SidebarGroupLabel className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 px-2.5 mb-1">
              {group.title}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="space-y-1">
                {group.items.map((item) => {
                  const Icon = getRouteIcon(item.url);
                  const isActive = pathname === item.url;
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        render={<Link href={item.url} />}
                        isActive={isActive}
                        className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                          isActive
                            ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm shadow-blue-600/20 hover:from-blue-700 hover:to-indigo-700 hover:text-white"
                            : "text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/70 hover:text-zinc-900 dark:hover:text-white"
                        }`}
                      >
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            isActive
                              ? "text-white"
                              : "text-zinc-400 dark:text-zinc-500"
                          }`}
                        />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="p-3 border-t border-zinc-100 dark:border-zinc-800/80 space-y-1.5">
        <Link
          href="/"
          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
        >
          <Home className="w-4 h-4 text-zinc-400" />
          <span>Back to Website</span>
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>{isLoggingOut ? "Logging out..." : "Sign Out"}</span>
        </button>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
