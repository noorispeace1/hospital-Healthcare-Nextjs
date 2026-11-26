"use client";

import { useQueryClient } from "@tanstack/react-query";
import {
  Bot,
  CalendarCheck,
  ChevronRight,
  HeartPulse,
  Home,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  Phone,
  ShieldCheck,
  Stethoscope,
  UserCheck,
  UserPlus,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "@/assets/svg/Logo";
import { toast } from "@/components/ui/toast";
import { useGetMe, useLogout, useMyAppointments } from "@/hooks";
import type { UserRole } from "@/types";

interface NavRoute {
  name: string;
  url: string;
  icon: typeof Home;
  badge?: number;
  isHighlight?: boolean;
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  const { data, isLoading } = useGetMe();
  const { mutate: logout, isPending: isLoggingOut } = useLogout();
  const queryClient = useQueryClient();

  const user = data?.data;
  const role: UserRole | undefined = user?.role;
  const hasDashboard =
    role === "SUPER_ADMIN" || role === "ADMIN" || role === "DOCTOR";

  const { data: myAppointmentsRes } = useMyAppointments(Boolean(user));
  const myAppointments = myAppointmentsRes?.data || [];
  const bookedCount = myAppointments.length;

  // Auto-close mobile menu on route change
  // biome-ignore lint/correctness/useExhaustiveDependencies: auto-close on navigation
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const baseRoutes: NavRoute[] = [
    { name: "Home", url: "/", icon: Home },
    { name: "Doctors", url: "/doctors", icon: UserCheck },
    { name: "Specialties", url: "/specialties", icon: Stethoscope },
    { name: "AI Health Assistant", url: "/ai-assistant", icon: Bot },
    { name: "About Us", url: "/about-us", icon: HeartPulse },
  ];

  // Dynamically add Booked Appointments when patient is logged in or appointments exist
  const routes: NavRoute[] = [
    ...baseRoutes,
    ...(user && (role === "PATIENT" || bookedCount > 0)
      ? [
          {
            name: "Booked Appointments",
            url: "/appointments",
            icon: CalendarCheck,
            badge: bookedCount > 0 ? bookedCount : undefined,
            isHighlight: true,
          },
        ]
      : []),
  ];

  const dashboardRoute: Partial<Record<UserRole, string>> = {
    SUPER_ADMIN: "/admin",
    ADMIN: "/admin",
    DOCTOR: "/doctor",
    PATIENT: "/appointments",
  };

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

  // User initials for classy avatar
  const userInitials = (user?.name || user?.email || "U")
    .split(" ")
    .map((n: string) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* 1. Top Emergency Announcement Bar (Classy Deep Indigo/Cobalt Gradient) */}
      <div className="bg-gradient-to-r from-slate-950 via-blue-950 to-indigo-950 text-white text-[11px] sm:text-xs py-1.5 px-4 sm:px-6 lg:px-8 border-b border-blue-900/40">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          {/* Emergency & Hotline info */}
          <div className="flex items-center gap-2.5 truncate">
            <span className="relative flex h-2 w-2 flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-semibold tracking-wide text-blue-100 truncate">
              24/7 AI Triage Active
            </span>
            <span className="hidden sm:inline text-blue-400/60">|</span>
            <a
              href="tel:+8801700000000"
              className="hidden sm:inline-flex items-center gap-1.5 text-blue-200 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3 text-emerald-400" />
              <span>
                Hotline:{" "}
                <strong className="text-white font-bold">
                  +880 1700-000000
                </strong>
              </span>
            </a>
          </div>

          {/* Quick link on top bar */}
          <div className="flex items-center gap-4 text-blue-200 flex-shrink-0">
            {!data ? (
              <Link
                href="/apply"
                className="hover:text-white transition-colors flex items-center gap-1 font-semibold text-[11px] sm:text-xs text-blue-100"
              >
                <Stethoscope className="w-3.5 h-3.5 text-cyan-400" />
                <span>Join as Doctor</span>
              </Link>
            ) : role === "PATIENT" && bookedCount > 0 ? (
              <Link
                href="/appointments"
                className="hover:text-white transition-colors flex items-center gap-1 font-semibold text-[11px] sm:text-xs text-emerald-300"
              >
                <CalendarCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Active Bookings ({bookedCount})</span>
              </Link>
            ) : (
              <div className="hidden sm:flex items-center gap-1 text-[11px] text-blue-300">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>BMDC Verified Healthcare</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar (Ultra-clean Classy Glassmorphism) */}
      <div className="backdrop-blur-xl bg-white/95 dark:bg-zinc-950/95 border-b border-slate-200/80 dark:border-zinc-800/80 shadow-xs transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          {/* Brand Logo & Name */}
          <Link
            href="/"
            className="flex items-center gap-3 group flex-shrink-0"
          >
            <div className="relative flex items-center justify-center p-1.5 rounded-xl bg-gradient-to-br from-blue-500/10 via-indigo-500/10 to-cyan-500/10 border border-blue-500/20 group-hover:scale-105 group-hover:border-blue-500/40 transition-all duration-300 shadow-xs">
              <Logo />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-black tracking-tight bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 bg-clip-text text-transparent">
                  Sync
                </span>
                <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-50">
                  Healthcare
                </span>
              </div>
              <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500 dark:text-zinc-400 -mt-1 hidden sm:block">
                Synchronized Medical Care
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {routes.map((route) => {
              const Icon = route.icon;
              const isActive =
                route.url === "/"
                  ? pathname === "/"
                  : pathname.startsWith(route.url);

              return (
                <Link
                  key={route.url}
                  href={route.url}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-all flex items-center gap-2 relative ${
                    route.isHighlight
                      ? "text-blue-600 dark:text-blue-400 bg-blue-50/90 dark:bg-blue-950/50 hover:bg-blue-100 dark:hover:bg-blue-900/50 border border-blue-200/80 dark:border-blue-900/80 shadow-xs"
                      : isActive
                        ? "text-blue-600 dark:text-blue-400 bg-slate-100/90 dark:bg-zinc-800/80 font-bold"
                        : "text-slate-600 hover:text-blue-600 dark:text-zinc-300 dark:hover:text-blue-400 hover:bg-slate-100/60 dark:hover:bg-zinc-800/50"
                  }`}
                >
                  <Icon
                    className={`w-3.5 h-3.5 ${route.isHighlight ? "text-blue-600 dark:text-blue-400" : ""}`}
                  />
                  <span>{route.name}</span>
                  {route.badge !== undefined && (
                    <span className="px-1.5 py-0.2 text-[10px] font-black rounded-full bg-blue-600 text-white shadow-2xs">
                      {route.badge}
                    </span>
                  )}
                  {isActive && !route.isHighlight && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-blue-600 rounded-full" />
                  )}
                </Link>
              );
            })}

            {hasDashboard && role && dashboardRoute[role] && (
              <Link
                href={dashboardRoute[role]}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 rounded-xl border border-blue-200/80 dark:border-blue-900/60 hover:bg-blue-100 transition-all shadow-xs ml-1"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>Dashboard</span>
              </Link>
            )}
          </nav>

          {/* Right Action Buttons (Desktop & Tablet) */}
          <div className="hidden sm:flex items-center gap-2.5">
            {!isLoading && !data && (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-slate-700 dark:text-zinc-200 hover:text-blue-600 rounded-xl hover:bg-slate-100 dark:hover:bg-zinc-800 transition-all"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Login</span>
                </Link>

                <Link
                  href="/register"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 rounded-xl shadow-xs hover:shadow-md transition-all active:scale-95"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Get Started</span>
                </Link>
              </div>
            )}

            {!isLoading && data && (
              <div className="flex items-center gap-2.5">
                {/* User Profile Pill - Clickable for everyone to view/edit profile */}
                <Link
                  href="/profile"
                  title="View & Edit Profile"
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-slate-50 dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 hover:border-blue-400 dark:hover:border-blue-600 hover:bg-blue-50/50 dark:hover:bg-blue-950/30 transition-all duration-200 cursor-pointer group shadow-2xs"
                >
                  <div className="relative w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-black text-[11px] flex items-center justify-center flex-shrink-0 shadow-xs overflow-hidden">
                    {user?.imageUrl ? (
                      // biome-ignore lint/a11y/useAltText: profile photo
                      // biome-ignore lint/performance/noImgElement: dynamic user avatar
                      <img
                        src={user.imageUrl}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      userInitials
                    )}
                    <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-zinc-900" />
                  </div>
                  <div className="text-left hidden md:block">
                    <div className="text-[11px] font-bold text-slate-900 dark:text-zinc-100 truncate max-w-[110px] group-hover:text-blue-600 transition-colors">
                      {user?.name || user?.email}
                    </div>
                    <span className="inline-block text-[9px] font-black uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      {role}
                    </span>
                  </div>
                </Link>

                {/* Patient "My Appointments" CTA */}
                {role === "PATIENT" && (
                  <Link
                    href="/appointments"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 rounded-xl shadow-xs hover:shadow-sm transition-all active:scale-95"
                  >
                    <CalendarCheck className="w-3.5 h-3.5" />
                    <span>My Appointments</span>
                    {bookedCount > 0 && (
                      <span className="px-1.5 py-0.2 text-[10px] font-black rounded-full bg-white text-blue-700">
                        {bookedCount}
                      </span>
                    )}
                  </Link>
                )}

                {/* Staff Go to Portal CTA */}
                {hasDashboard && role && dashboardRoute[role] && (
                  <Link
                    href={dashboardRoute[role]}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs transition-all active:scale-95"
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    <span>Portal</span>
                  </Link>
                )}

                {/* Logout Button */}
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  title="Sign out securely"
                  className="p-2 rounded-xl text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 border border-slate-200 dark:border-zinc-800 hover:border-rose-200 transition-all active:scale-95 cursor-pointer"
                  aria-label="Logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Hamburger Button */}
          <div className="lg:hidden flex items-center gap-2">
            {!isLoading && data && role === "PATIENT" && (
              <Link
                href="/appointments"
                className="sm:hidden inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold text-white bg-blue-600 rounded-lg shadow-xs"
              >
                <CalendarCheck className="w-3 h-3" />
                <span>Appointments ({bookedCount})</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-all active:scale-95"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-slate-900 dark:text-white" />
              ) : (
                <Menu className="w-5 h-5 text-slate-900 dark:text-white" />
              )}
            </button>
          </div>
        </div>

        {/* 3. Mobile Navigation Drawer (Classy Full-Featured Sheet) */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200/90 dark:border-zinc-800/90 backdrop-blur-2xl bg-white/98 dark:bg-zinc-950/98 px-4 py-5 space-y-4 shadow-xl animate-in slide-in-from-top-2 duration-200">
            {/* User Profile Card on Mobile (if logged in) */}
            {user && (
              <div className="p-3.5 rounded-2xl bg-gradient-to-r from-blue-50/80 via-indigo-50/60 to-cyan-50/80 dark:from-zinc-900 dark:to-zinc-850 border border-blue-200/60 dark:border-zinc-800 flex items-center justify-between">
                <Link
                  href="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 group flex-1"
                >
                  <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-extrabold text-xs flex items-center justify-center flex-shrink-0 shadow-xs overflow-hidden">
                    {user?.imageUrl ? (
                      // biome-ignore lint/a11y/useAltText: profile photo
                      // biome-ignore lint/performance/noImgElement: dynamic user avatar
                      <img
                        src={user.imageUrl}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      userInitials
                    )}
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">
                      {user.name || user.email}
                    </h4>
                    <span className="inline-block px-1.5 py-0.2 rounded-full text-[9px] font-black bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                      {role} • View Profile
                    </span>
                  </div>
                </Link>

                {role === "PATIENT" ? (
                  <Link
                    href="/appointments"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-1.5 bg-blue-600 text-white text-xs font-bold rounded-xl shadow-xs"
                  >
                    My Bookings ({bookedCount})
                  </Link>
                ) : hasDashboard && role && dashboardRoute[role] ? (
                  <Link
                    href={dashboardRoute[role]}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-1.5 bg-blue-600 text-white text-xs font-bold rounded-xl shadow-xs"
                  >
                    Portal
                  </Link>
                ) : null}
              </div>
            )}

            {/* Mobile Nav Links */}
            <nav className="flex flex-col space-y-1">
              {routes.map((route) => {
                const Icon = route.icon;
                const isActive =
                  route.url === "/"
                    ? pathname === "/"
                    : pathname.startsWith(route.url);

                return (
                  <Link
                    key={route.url}
                    href={route.url}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-all ${
                      route.isHighlight
                        ? "text-blue-600 dark:text-blue-400 bg-blue-50/90 dark:bg-blue-950/40 font-bold border border-blue-200/80 dark:border-blue-900/60"
                        : isActive
                          ? "text-blue-600 dark:text-blue-400 bg-slate-100 dark:bg-zinc-800 font-bold"
                          : "text-slate-700 dark:text-zinc-200 hover:bg-slate-100 dark:hover:bg-zinc-800"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon
                        className={`w-4 h-4 ${route.isHighlight ? "text-blue-600" : "text-slate-500 dark:text-zinc-400"}`}
                      />
                      <span>{route.name}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {route.badge !== undefined && (
                        <span className="px-2 py-0.5 text-[10px] font-black rounded-full bg-blue-600 text-white">
                          {route.badge}
                        </span>
                      )}
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                    </div>
                  </Link>
                );
              })}

              {hasDashboard && role && dashboardRoute[role] && (
                <Link
                  href={dashboardRoute[role]}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3.5 py-2.5 text-xs font-bold text-blue-600 bg-blue-50 dark:bg-blue-950/40 rounded-xl flex items-center justify-between"
                >
                  <div className="flex items-center gap-2.5">
                    <LayoutDashboard className="w-4 h-4" />
                    <span>Go to Staff Portal</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </nav>

            {/* Mobile Actions Bottom */}
            <div className="pt-3 border-t border-slate-200 dark:border-zinc-800 flex flex-col gap-2">
              {!data ? (
                <>
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full text-center py-2.5 text-xs font-bold border border-slate-200 dark:border-zinc-700 rounded-xl text-slate-800 dark:text-zinc-200 hover:bg-slate-50 transition-colors"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full text-center py-2.5 text-xs font-bold bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl shadow-xs"
                  >
                    Register as Patient
                  </Link>
                  <Link
                    href="/apply"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full text-center py-2.5 text-xs font-bold bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 rounded-xl"
                  >
                    Apply as Doctor
                  </Link>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                  disabled={isLoggingOut}
                  className="w-full py-2.5 text-xs font-bold text-rose-600 bg-rose-50/60 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900 rounded-xl transition-colors flex items-center justify-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout from Account</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
