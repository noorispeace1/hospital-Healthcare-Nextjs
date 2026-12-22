"use client";

import { useQueryClient } from "@tanstack/react-query";
import {
  CalendarCheck,
  CalendarClock,
  ChevronRight,
  CreditCard,
  Home,
  LayoutDashboard,
  LogOut,
  Newspaper,
  Pill,
  ShieldCheck,
  Stethoscope,
  UserCheck,
  UserCircle,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "@/components/ui/toast";
import { useGetMe, useLogout } from "@/hooks";
import type { UserRole } from "@/types";

interface SidebarLink {
  label: string;
  href: string;
  icon: typeof LayoutDashboard;
}

const adminLinks: SidebarLink[] = [
  { label: "Dashboard Overview", href: "/admin", icon: LayoutDashboard },
  {
    label: "Approve Doctors",
    href: "/admin/approve-doctor",
    icon: ShieldCheck,
  },
  { label: "All Doctors", href: "/admin/doctors", icon: Stethoscope },
  { label: "Schedules", href: "/admin/schedules", icon: CalendarClock },
  { label: "Appointments", href: "/admin/appointments", icon: CalendarCheck },
  { label: "Payments", href: "/admin/payments", icon: CreditCard },
];

const doctorLinks: SidebarLink[] = [
  { label: "Dashboard", href: "/doctor", icon: LayoutDashboard },
  { label: "My Appointments", href: "/doctor/appointments", icon: CalendarCheck },
  { label: "My Schedules", href: "/doctor/schedules", icon: CalendarClock },
  { label: "My Profile", href: "/doctor/profile", icon: UserCircle },
];

const siteLinks: SidebarLink[] = [
  { label: "Home", href: "/", icon: Home },
  { label: "Doctors", href: "/doctors", icon: UserCheck },
  { label: "Products", href: "/products", icon: Pill },
  { label: "Media Hub", href: "/media", icon: Newspaper },
];

export default function PortalSlideSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [dragOffset, setDragOffset] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const isEdgeDrag = useRef(false);

  const pathname = usePathname();
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data } = useGetMe();
  const { mutate: logout, isPending: isLoggingOut } = useLogout();

  const user = data?.data;
  const role: UserRole | undefined = user?.role;
  const isStaff =
    role === "SUPER_ADMIN" || role === "ADMIN" || role === "DOCTOR";

  // Close drawer on route change
  // biome-ignore lint/correctness/useExhaustiveDependencies: close drawer on navigation
  useEffect(() => {
    setIsOpen(false);
    setDragOffset(null);
  }, [pathname]);

  // Close on Escape key & allow external header button to open the same single sidebar
  useEffect(() => {
    const onOpenEvent = () => setIsOpen(true);
    window.addEventListener("open-portal-sidebar", onOpenEvent);
    return () => window.removeEventListener("open-portal-sidebar", onOpenEvent);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  // Touch swipe-to-open from left edge & swipe-to-close when open
  useEffect(() => {
    if (!isStaff) return;

    const handleTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      touchStartX.current = touch.clientX;
      touchStartY.current = touch.clientY;
      isEdgeDrag.current = !isOpen && touch.clientX <= 42;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (touchStartX.current === null || touchStartY.current === null) return;
      const touch = e.touches[0];
      if (!touch) return;

      const deltaX = touch.clientX - touchStartX.current;
      const deltaY = Math.abs(touch.clientY - touchStartY.current);

      // Ignore vertical scrolls
      if (deltaY > Math.abs(deltaX) && dragOffset === null) return;

      if (isEdgeDrag.current && deltaX > 0) {
        setDragOffset(Math.min(deltaX, 288));
      } else if (isOpen && deltaX < 0) {
        setDragOffset(Math.max(288 + deltaX, 0));
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (touchStartX.current === null) return;
      const touch = e.changedTouches[0];
      const deltaX = touch ? touch.clientX - touchStartX.current : 0;

      if (isEdgeDrag.current && deltaX > 65) {
        setIsOpen(true);
      } else if (isOpen && deltaX < -65) {
        setIsOpen(false);
      }

      touchStartX.current = null;
      touchStartY.current = null;
      isEdgeDrag.current = false;
      setDragOffset(null);
    };

    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [isStaff, isOpen, dragOffset]);

  // Only show staff dashboard portal sidebar to SUPER_ADMIN, ADMIN, DOCTOR
  if (!isStaff || !user) return null;

  const portalLinks = role === "DOCTOR" ? doctorLinks : adminLinks;
  const userInitials = (user.name || user.email || "U")
    .split(" ")
    .map((n: string) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => {
        toast.add({
          title: "Logged Out",
          description: "You have been safely logged out.",
          type: "success",
        });
        queryClient.removeQueries({ queryKey: ["user"] });
        setIsOpen(false);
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

  const drawerTransform =
    dragOffset !== null
      ? `translateX(${dragOffset - 288}px)`
      : isOpen
        ? "translateX(0px)"
        : "translateX(-100%)";

  return (
    <>
      {/* Left-Edge Sleek Vertical Portal Handle (Tap on mobile/desktop or swipe right from left edge) */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open Dashboard Portal Sidebar"
          title="Open Portal Dashboard (or swipe right from left edge)"
          className="fixed left-0 top-1/2 -translate-y-1/2 z-40 group flex flex-col items-center justify-center gap-2 py-4 px-1.5 sm:px-2 rounded-r-2xl bg-[#071a2b]/95 hover:bg-[#0284c7] text-white border border-l-0 border-[#14b8a6]/50 shadow-[4px_0_24px_rgba(2,132,199,0.28)] backdrop-blur-md transition-all duration-300 cursor-pointer"
        >
          <LayoutDashboard className="w-4 h-4 text-[#14b8a6] group-hover:text-white transition-colors" />
          <span
            className="text-[10px] font-black uppercase tracking-[0.22em] text-white select-none"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            Portal
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-[#14b8a6] group-hover:text-white group-hover:translate-x-0.5 transition-all" />
        </button>
      )}

      {/* Subtle invisible left-edge touch visual indicator for mobile swipe */}
      {!isOpen && (
        <div
          aria-hidden="true"
          className="fixed left-0 inset-y-0 w-1 bg-gradient-to-b from-transparent via-[#14b8a6]/40 to-transparent z-30 pointer-events-none lg:hidden"
        />
      )}

      {/* Backdrop Overlay */}
      <div
        onClick={() => setIsOpen(false)}
        onKeyDown={(e) => e.key === "Enter" && setIsOpen(false)}
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-[60] bg-[#071a2b]/70 backdrop-blur-xs transition-opacity duration-300 ${
          isOpen || (dragOffset !== null && dragOffset > 10)
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Slide-out Left Portal Sidebar Drawer */}
      <aside
        aria-label="Portal Dashboard Sidebar"
        style={{
          transform: drawerTransform,
          transition:
            dragOffset !== null ? "none" : "transform 300ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className="fixed top-0 left-0 bottom-0 z-[70] w-72 max-w-[85vw] bg-[#071a2b] text-white border-r border-white/15 shadow-2xl flex flex-col"
      >
        {/* Drawer Header */}
        <div className="pt-8 pb-5 px-5 border-b border-white/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-[#0284c7] text-white font-black text-xs flex items-center justify-center shrink-0 ring-2 ring-[#14b8a6]/50 overflow-hidden">
              {user.imageUrl ? (
                // biome-ignore lint/a11y/useAltText: user avatar
                // biome-ignore lint/performance/noImgElement: dynamic avatar
                <img
                  src={user.imageUrl}
                  className="w-full h-full object-cover"
                />
              ) : (
                userInitials
              )}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-white truncate">
                {user.name || user.email}
              </p>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 mt-0.5 rounded-full text-[9px] font-black uppercase tracking-wider bg-[#14b8a6]/20 text-[#14b8a6] border border-[#14b8a6]/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[#14b8a6]" />
                {role.replace("_", " ")}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close portal sidebar"
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Navigation */}
        <div className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
          {/* Role-Based Dashboard Portal Links */}
          <div>
            <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[#14b8a6]">
              {role === "DOCTOR" ? "Doctor Portal" : "Admin & Portal"}
            </p>
            <nav className="space-y-1">
              {portalLinks.map((item) => {
                const Icon = item.icon;
                const isActive =
                  item.href === "/admin" || item.href === "/doctor"
                    ? pathname === item.href
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      isActive
                        ? "bg-[#0284c7] text-white shadow-md shadow-[#0284c7]/25"
                        : "text-white/85 hover:bg-white/10 hover:text-[#14b8a6]"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 opacity-60" />
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Quick Website Links */}
          <div className="pt-4 border-t border-white/10">
            <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-white/50">
              Quick Navigation
            </p>
            <nav className="space-y-1">
              {siteLinks.map((item) => {
                const Icon = item.icon;
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                      isActive
                        ? "bg-white/10 text-[#14b8a6]"
                        : "text-white/75 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Footer / Swipe Hint & Sign Out */}
        <div className="p-4 border-t border-white/10 space-y-2.5">
          <p className="text-[10px] text-center text-white/45 lg:hidden">
            Swipe left to close • Swipe right from edge to open
          </p>
          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-white/10 hover:bg-[#0284c7] text-white text-xs font-bold transition-colors cursor-pointer disabled:opacity-50"
          >
            <LogOut className="w-4 h-4" />
            <span>{isLoggingOut ? "Signing out..." : "Sign Out"}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
