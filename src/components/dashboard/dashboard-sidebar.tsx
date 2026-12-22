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
      ? "bg-purple-500/15 text-purple-300 border-purple-400/30"
      : actualRole === "ADMIN"
        ? "bg-[#0284c7]/20 text-sky-300 border-[#0284c7]/35"
        : "bg-[#14b8a6]/15 text-[#5eead4] border-[#14b8a6]/30";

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
    <Sidebar className="border-r border-white/10 bg-[#091d31] text-slate-100">
      <SidebarHeader className="border-b border-white/10 bg-[#091d31] p-4">
        <Link href="/" className="group flex items-center gap-2.5">
          <div className="shrink-0 rounded-xl border border-[#14b8a6]/25 bg-[#0d263e] p-1.5 transition-transform group-hover:scale-105">
            <Logo />
          </div>
          <div className="flex min-w-0 flex-col">
            <div className="flex items-center gap-1 leading-none">
              <span className="text-base font-extrabold text-[#14b8a6]">
                Sync
              </span>
              <span className="truncate text-base font-bold text-white">
                Healthcare
              </span>
            </div>
            <span
              className={`mt-1.5 inline-flex w-fit items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${roleBadgeColor}`}
            >
              <ShieldCheck className="h-3 w-3 shrink-0" />
              {roleBadgeLabel}
            </span>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent className="space-y-2 bg-[#091d31] px-2.5 py-4">
        {routes.map((group) => (
          <SidebarGroup key={group.title} className="px-0.5">
            <SidebarGroupLabel className="mb-1.5 px-2.5 text-[10px] font-bold uppercase tracking-widest text-slate-400">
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
                        className={`flex w-full min-w-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                          isActive
                            ? "bg-gradient-to-r from-[#0284c7] to-[#0d9488] text-white shadow-md shadow-[#0284c7]/25 hover:from-[#0369a1] hover:to-[#0f766e] hover:text-white"
                            : "text-slate-300 hover:bg-[#0d263e] hover:text-white"
                        }`}
                      >
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            isActive ? "text-white" : "text-slate-400"
                          }`}
                        />
                        <span className="truncate">{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="space-y-1.5 border-t border-white/10 bg-[#091d31] p-3">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-slate-300 transition-colors hover:bg-[#0d263e] hover:text-white"
        >
          <Home className="h-4 w-4 shrink-0 text-[#14b8a6]" />
          <span>Back to Website</span>
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-semibold text-rose-400 transition-colors hover:bg-rose-500/15 hover:text-rose-300"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          <span>{isLoggingOut ? "Logging out..." : "Sign Out"}</span>
        </button>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
