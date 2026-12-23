"use client";

import { useQueryClient } from "@tanstack/react-query";
import {
  Activity,
  CalendarCheck,
  Check,
  ChevronDown,
  ChevronRight,
  Globe,
  HeartPulse,
  Home,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  Newspaper,
  Pill,
  Search,
  Stethoscope,
  UserCheck,
  UserPlus,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import Logo from "@/assets/svg/Logo";
import { toast } from "@/components/ui/toast";
import { doctorsData } from "@/data/doctors-data";
import { useGetMe, useLogout, useMyAppointments } from "@/hooks";
import {
  ARTICLE_ITEMS,
  NEWSROOM_ITEMS,
  PHARMA_PRODUCTS,
} from "@/lib/products.data";
import { useLanguage } from "@/providers/language.provider";
import type { UserRole } from "@/types";

interface NavChildRoute {
  name: string;
  url: string;
}

interface NavRoute {
  name: string;
  url: string;
  icon: typeof Home;
  badge?: number;
  isHighlight?: boolean;
  children?: NavChildRoute[];
}

interface SearchResult {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  type: "Doctor" | "Product" | "News" | "Article";
}

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  const router = useRouter();
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();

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

  // Close popovers on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Auto-close mobile menu on route change
  // biome-ignore lint/correctness/useExhaustiveDependencies: auto-close on navigation
  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
    setLangOpen(false);
  }, [pathname]);

  const searchResults = useMemo<SearchResult[]>(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];

    const matchedDoctors: SearchResult[] = doctorsData
      .filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.specialty.toLowerCase().includes(q),
      )
      .slice(0, 3)
      .map((d) => ({
        id: `doc-${d.id}`,
        title: d.name,
        subtitle: d.specialty,
        href: `/doctors/${d.id}`,
        type: "Doctor",
      }));

    const matchedProducts: SearchResult[] = PHARMA_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.generic.toLowerCase().includes(q) ||
        p.therapeutic.toLowerCase().includes(q),
    )
      .slice(0, 3)
      .map((p) => ({
        id: `prod-${p.id}`,
        title: p.name,
        subtitle: `${p.therapeutic} • ${p.dosage}`,
        href: "/products",
        type: "Product",
      }));

    const matchedNews: SearchResult[] = NEWSROOM_ITEMS.filter((n) =>
      n.title.toLowerCase().includes(q),
    )
      .slice(0, 2)
      .map((n) => ({
        id: `news-${n.id}`,
        title: n.title,
        subtitle: n.date,
        href: "/media/newsroom",
        type: "News",
      }));

    const matchedArticles: SearchResult[] = ARTICLE_ITEMS.filter((a) =>
      a.title.toLowerCase().includes(q),
    )
      .slice(0, 2)
      .map((a) => ({
        id: `art-${a.id}`,
        title: a.title,
        subtitle: a.category,
        href: "/media/article",
        type: "Article",
      }));

    return [
      ...matchedDoctors,
      ...matchedProducts,
      ...matchedNews,
      ...matchedArticles,
    ].slice(0, 8);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    if (searchResults.length > 0 && searchResults[0].type !== "Doctor") {
      router.push(searchResults[0].href);
      setSearchOpen(false);
      return;
    }
    router.push(`/doctors?q=${encodeURIComponent(trimmed)}`);
    setSearchOpen(false);
  };

  const baseRoutes: NavRoute[] = [
    { name: t("Home", "হোম"), url: "/", icon: Home },
    { name: t("Doctors", "ডাক্তার"), url: "/doctors", icon: UserCheck },
    { name: t("Product", "প্রোডাক্ট"), url: "/products", icon: Pill },
    {
      name: t("Media", "মিডিয়া"),
      url: "/media",
      icon: Newspaper,
      children: [
        { name: t("Newsroom", "নিউজরুম"), url: "/media/newsroom" },
        { name: t("Article", "আর্টিকেল"), url: "/media/article" },
        { name: t("Gallery", "গ্যালারি"), url: "/media/gallery" },
      ],
    },
    {
      name: t("Specialties", "বিভাগসমূহ"),
      url: "/specialties",
      icon: Stethoscope,
    },
    {
      name: t("AI Health Assistant", "AI সহকারী"),
      url: "/ai-assistant",
      icon: Activity,
    },
    { name: t("About Us", "আমাদের সম্পর্কে"), url: "/about-us", icon: HeartPulse },
  ];

  const routes: NavRoute[] = [
    ...baseRoutes,
    ...(user && (role === "PATIENT" || bookedCount > 0)
      ? [
          {
            name: t("Booked Appointments", "অ্যাপয়েন্টমেন্ট"),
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
          title: t("Logged Out", "লগআউট সম্পন্ন"),
          description: t(
            "You have been safely logged out.",
            "আপনি নিরাপদে লগআউট হয়েছেন।",
          ),
          type: "success",
        });
        queryClient.removeQueries({ queryKey: ["user"] });
        router.push("/");
        router.refresh();
      },
      onError: () => {
        toast.add({
          title: t("Logout Failed", "লগআউট ব্যর্থ"),
          description: t(
            "Something went wrong while logging out.",
            "লগআউট করার সময় সমস্যা হয়েছে।",
          ),
          type: "error",
        });
      },
    });
  };

  const userInitials = (user?.name || user?.email || "U")
    .split(" ")
    .map((n: string) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const marqueeItems =
    lang === "bn"
      ? [
          "২৪/৭ AI ট্রায়াজ সেবা চালু",
          "জরুরি হটলাইন: +৮৮০ ১৭০০-০০০০০০",
          "২১০+ BMDC ভেরিফাইড বিশেষজ্ঞ ডাক্তার",
          "সরাসরি বিকাশ পেমেন্ট ও ডিজিটাল ইনভয়েস",
          "একই দিনে প্যাথলজি ও ডায়াগনস্টিক রিপোর্ট",
          "রেজিস্টার্ড ডাক্তারের পরামর্শ ছাড়া ওষুধ সেবন করবেন না",
        ]
      : [
          "24/7 AI Triage Active",
          "Emergency Hotline: +880 1700-000000",
          "210+ BMDC Verified Medical Specialists",
          "Instant bKash Slot Booking & Digital Invoices",
          "Same-Day Diagnostic Pathology & Imaging Reports",
          "Use Medicine Only as Prescribed by a Registered Doctor",
        ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#071a2b]">
      {/* 1. Top Hospital Marquee Bar */}
      <div className="bg-[#0284c7] text-white text-[11px] sm:text-xs py-1.5 overflow-hidden">
        <div className="max-w-full flex items-center">
          <div className="flex-1 overflow-hidden">
            <div className="hospital-marquee-track flex items-center gap-8 pr-8">
              {[...marqueeItems, ...marqueeItems].map((text, idx) => (
                <span
                  // biome-ignore lint/suspicious/noArrayIndexKey: duplicated marquee track
                  key={`${text}-${idx}`}
                  className="inline-flex items-center gap-2.5 whitespace-nowrap font-medium tracking-wide text-white"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#14b8a6] ring-2 ring-white/40" />
                  <span>{text}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-3 px-4 border-l border-white/25 bg-[#0284c7] shrink-0">
            {!data ? (
              <Link
                href="/apply"
                className="hover:text-white/80 transition-colors flex items-center gap-1 font-bold text-[11px] text-white whitespace-nowrap"
              >
                <Stethoscope className="w-3.5 h-3.5" />
                <span>{t("Join as Doctor", "ডাক্তার হিসেবে যোগ দিন")}</span>
              </Link>
            ) : (
              <Link
                href="/appointments"
                className="hover:text-white/80 transition-colors flex items-center gap-1 font-bold text-[11px] text-white whitespace-nowrap"
              >
                <CalendarCheck className="w-3.5 h-3.5" />
                <span>
                  {t("Active Bookings", "অ্যাপয়েন্টমেন্ট")} ({bookedCount})
                </span>
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* 2. Sticky Navigation Bar (Unified dark navy #071a2b across mobile, tablet & desktop) */}
      <div className="w-full bg-[#071a2b]/95 backdrop-blur-md text-white border-b border-white/10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          {/* Brand Logo & Name */}
          <Link
            href="/"
            className="flex items-center gap-3 group flex-shrink-0"
          >
            <div className="relative flex items-center justify-center p-1.5 rounded-xl bg-white/10 border border-[#14b8a6]/35 group-hover:scale-105 group-hover:border-[#14b8a6] transition-all duration-300">
              <Logo />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-[#14b8a6]">
                  Sync
                </span>
                <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                  Healthcare
                </span>
              </div>
            </div>
          </Link>

          {/* Right Side: Upper Row (Search pill + Language + Auth) & Lower Row (Nav Links) */}
          <div className="hidden lg:flex flex-col items-end gap-2">
            {/* Upper Utility Row — matches screenshot Search... pill + Language 🌐 */}
            <div className="flex items-center gap-4">
              {/* Pill Search Bar */}
              <div ref={searchRef} className="relative">
                <form onSubmit={handleSearchSubmit} className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onFocus={() => setSearchOpen(true)}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setSearchOpen(true);
                    }}
                    placeholder={t("Search...", "সার্চ করুন...")}
                    aria-label="Search doctors, products, and media"
                    className="w-56 h-8.5 pl-4 pr-9 rounded-full bg-transparent border border-[#14b8a6]/80 focus:border-[#14b8a6] focus:outline-none focus:ring-2 focus:ring-[#14b8a6]/25 text-xs text-white placeholder:text-white/65 transition-all"
                  />
                  <button
                    type="submit"
                    aria-label="Search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/75 hover:text-[#14b8a6] cursor-pointer"
                  >
                    <Search className="w-3.5 h-3.5" />
                  </button>
                </form>

                {searchOpen && searchQuery.trim().length > 0 && (
                  <div className="absolute right-0 top-full mt-2 w-72 rounded-2xl bg-[#0a2239]/98 backdrop-blur-xl border border-[#14b8a6]/30 shadow-2xl overflow-hidden z-50">
                    {searchResults.length > 0 ? (
                      <div className="py-1.5 max-h-80 overflow-y-auto">
                        {searchResults.map((res) => (
                          <Link
                            key={res.id}
                            href={res.href}
                            onClick={() => {
                              setSearchOpen(false);
                              setSearchQuery("");
                            }}
                            className="flex items-center justify-between gap-2 px-4 py-2.5 hover:bg-white/10 transition-colors"
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-white truncate">
                                {res.title}
                              </p>
                              <p className="text-[10px] text-white/60 truncate">
                                {res.subtitle}
                              </p>
                            </div>
                            <span className="shrink-0 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#0284c7]/25 text-[#14b8a6]">
                              {res.type}
                            </span>
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <p className="px-4 py-3 text-xs text-white/65 text-center">
                        {t("No matching results found", "কোনো ফলাফল পাওয়া যায়নি")}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Language Switcher Dropdown */}
              <div ref={langRef} className="relative">
                <button
                  type="button"
                  onClick={() => setLangOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white hover:text-[#14b8a6] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{lang === "bn" ? "বাংলা" : "Language"}</span>
                  <Globe className="w-4 h-4" />
                </button>

                {langOpen && (
                  <div className="absolute right-0 top-full mt-2 w-36 rounded-xl bg-[#0a2239]/98 backdrop-blur-xl border border-[#14b8a6]/30 shadow-2xl overflow-hidden py-1 z-50">
                    <button
                      type="button"
                      onClick={() => {
                        setLang("en");
                        setLangOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                        lang === "en"
                          ? "bg-[#0284c7]/25 text-[#14b8a6]"
                          : "text-white/90 hover:bg-white/10"
                      }`}
                    >
                      <span>English</span>
                      {lang === "en" && <Check className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setLang("bn");
                        setLangOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                        lang === "bn"
                          ? "bg-[#0284c7]/25 text-[#14b8a6]"
                          : "text-white/90 hover:bg-white/10"
                      }`}
                    >
                      <span>বাংলা</span>
                      {lang === "bn" && <Check className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                )}
              </div>

              {/* Auth Actions */}
              {!isLoading && !data && (
                <div className="flex items-center gap-2 pl-2 border-l border-white/15">
                  <Link
                    href="/login"
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold text-white/90 hover:text-[#14b8a6] transition-colors whitespace-nowrap"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>{t("Login", "লগইন")}</span>
                  </Link>

                  <Link
                    href="/register"
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-bold text-white bg-[#0284c7] hover:bg-[#0d9488] rounded-full transition-all active:scale-95 whitespace-nowrap"
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    <span>{t("Get Started", "শুরু করুন")}</span>
                  </Link>
                </div>
              )}

              {!isLoading && data && (
                <div className="flex items-center gap-2 pl-2 border-l border-white/15">
                  <Link
                    href="/profile"
                    title="View & Edit Profile"
                    className="flex items-center gap-2 pr-2.5 py-0.5 rounded-full hover:bg-white/10 transition-all cursor-pointer group"
                  >
                    <div className="relative w-7 h-7 rounded-full bg-[#0284c7] text-white font-black text-[10px] flex items-center justify-center flex-shrink-0 overflow-hidden">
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
                    </div>
                    <span className="text-[11px] font-bold text-white group-hover:text-[#14b8a6] max-w-[100px] truncate">
                      {user?.name || user?.email}
                    </span>
                  </Link>

                  {hasDashboard && role && dashboardRoute[role] && (
                    <Link
                      href={dashboardRoute[role]}
                      className="inline-flex items-center gap-1 px-3 py-1 text-[11px] font-bold text-white bg-[#0284c7] hover:bg-[#0d9488] rounded-full transition-all"
                    >
                      <LayoutDashboard className="w-3 h-3" />
                      <span>{t("Portal", "পোর্টাল")}</span>
                    </Link>
                  )}

                  <button
                    type="button"
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                    title="Sign out"
                    className="p-1.5 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                    aria-label="Logout"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>

            {/* Lower Navigation Links Row */}
            <nav className="flex items-center gap-1">
              {routes.map((route) => {
                const isActive =
                  route.url === "/"
                    ? pathname === "/"
                    : pathname.startsWith(route.url);

                if (route.children && route.children.length > 0) {
                  return (
                    <div key={route.url} className="relative group">
                      <Link
                        href={route.url}
                        className={`px-3 py-1.5 text-xs font-semibold transition-all flex items-center gap-1 relative whitespace-nowrap ${
                          isActive
                            ? "text-[#14b8a6] font-bold"
                            : "text-white/90 hover:text-[#14b8a6]"
                        }`}
                      >
                        <span>{route.name}</span>
                        <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" />
                        {isActive && (
                          <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#14b8a6] rounded-full" />
                        )}
                      </Link>

                      {/* Media dropdown: Newsroom, Article, Gallery */}
                      <div className="invisible opacity-0 translate-y-1.5 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-200 absolute left-0 top-full pt-2 z-50 min-w-[170px]">
                        <div className="rounded-xl overflow-hidden bg-[#0a2239]/98 backdrop-blur-xl border border-[#14b8a6]/30 shadow-2xl py-1.5">
                          {route.children.map((child) => {
                            const isChildActive = pathname === child.url;
                            return (
                              <Link
                                key={child.url}
                                href={child.url}
                                className={`block px-4 py-2.5 text-xs font-semibold transition-colors ${
                                  isChildActive
                                    ? "bg-[#0284c7]/25 text-[#14b8a6]"
                                    : "text-white/90 hover:bg-white/10 hover:text-[#14b8a6]"
                                }`}
                              >
                                {child.name}
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <Link
                    key={route.url}
                    href={route.url}
                    className={`px-3 py-1.5 text-xs font-semibold transition-all flex items-center gap-1.5 relative whitespace-nowrap ${
                      route.isHighlight
                        ? "text-[#14b8a6] font-bold"
                        : isActive
                          ? "text-[#14b8a6] font-bold"
                          : "text-white/90 hover:text-[#14b8a6]"
                    }`}
                  >
                    <span>{route.name}</span>
                    {route.badge !== undefined && (
                      <span className="px-1.5 py-0.2 text-[10px] font-black rounded-full bg-[#0284c7] text-white">
                        {route.badge}
                      </span>
                    )}
                    {isActive && (
                      <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#14b8a6] rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Mobile & Tablet Controls */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "bn" : "en")}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border border-white/25 bg-white/5 text-[11px] font-bold text-white hover:border-[#14b8a6] hover:text-[#14b8a6] transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === "en" ? "BN" : "EN"}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl border border-white/25 bg-white/5 text-white hover:bg-white/10 hover:border-[#14b8a6] transition-all active:scale-95 cursor-pointer"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* 3. Mobile & Tablet Navigation Drawer (Unified dark navy #071a2b) */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#071a2b] text-white px-4 py-5 space-y-4 shadow-2xl max-h-[calc(100dvh-6.5rem)] overflow-y-auto">
            {/* Mobile Search Pill */}
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t("Search...", "সার্চ করুন...")}
                className="w-full h-10 pl-4 pr-10 rounded-full bg-white/5 border border-[#14b8a6]/70 text-xs text-white placeholder:text-white/55 focus:outline-none focus:ring-2 focus:ring-[#14b8a6]/30"
              />
              <button
                type="submit"
                aria-label="Search"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/75 hover:text-[#14b8a6]"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            {searchQuery.trim().length > 0 && searchResults.length > 0 && (
              <div className="rounded-xl border border-[#14b8a6]/30 bg-[#0a2239] divide-y divide-white/10 overflow-hidden">
                {searchResults.slice(0, 5).map((res) => (
                  <Link
                    key={res.id}
                    href={res.href}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setSearchQuery("");
                    }}
                    className="flex items-center justify-between px-3.5 py-2.5 text-xs text-white hover:bg-white/10"
                  >
                    <span className="truncate font-medium">{res.title}</span>
                    <span className="text-[9px] font-bold uppercase text-[#14b8a6] ml-2">
                      {res.type}
                    </span>
                  </Link>
                ))}
              </div>
            )}

            {/* User Profile Card on Mobile */}
            {user && (
              <div className="p-3.5 rounded-2xl bg-[#0a2239] border border-white/10 flex items-center justify-between">
                <Link
                  href="/profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 group flex-1"
                >
                  <div className="relative w-10 h-10 rounded-full bg-[#0284c7] text-white font-extrabold text-xs flex items-center justify-center flex-shrink-0 overflow-hidden">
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
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#14b8a6] ring-2 ring-[#0a2239]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white">
                      {user.name || user.email}
                    </h4>
                    <span className="inline-block px-1.5 py-0.2 rounded-full text-[9px] font-black bg-[#14b8a6]/15 text-[#14b8a6]">
                      {role} • {t("View Profile", "প্রোফাইল দেখুন")}
                    </span>
                  </div>
                </Link>

                {hasDashboard && role && dashboardRoute[role] && (
                  <Link
                    href={dashboardRoute[role]}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-1.5 bg-[#0284c7] hover:bg-[#0d9488] text-white text-xs font-bold rounded-xl"
                  >
                    {t("Portal", "পোর্টাল")}
                  </Link>
                )}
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
                  <div key={route.url} className="space-y-1">
                    <Link
                      href={route.url}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-all ${
                        isActive
                          ? "text-[#14b8a6] bg-white/10 font-bold"
                          : "text-white/90 hover:bg-white/10 hover:text-[#14b8a6]"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon
                          className={`w-4 h-4 ${isActive ? "text-[#14b8a6]" : "text-white/70"}`}
                        />
                        <span>{route.name}</span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-white/40" />
                    </Link>

                    {route.children && route.children.length > 0 && (
                      <div className="pl-9 pr-2 space-y-0.5">
                        {route.children.map((child) => (
                          <Link
                            key={child.url}
                            href={child.url}
                            onClick={() => setMobileMenuOpen(false)}
                            className={`block px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                              pathname === child.url
                                ? "text-[#14b8a6] bg-white/10 font-bold"
                                : "text-white/75 hover:bg-white/10 hover:text-[#14b8a6]"
                            }`}
                          >
                            {child.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Mobile Actions Bottom */}
            <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
              {!data ? (
                <>
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full text-center py-2.5 text-xs font-bold border border-white/25 rounded-xl text-white hover:bg-white/10 transition-colors"
                  >
                    {t("Login", "লগইন")}
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full text-center py-2.5 text-xs font-bold bg-[#0284c7] hover:bg-[#0d9488] text-white rounded-xl transition-colors"
                  >
                    {t("Register as Patient", "পেশেন্ট রেজিস্ট্রেশন")}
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
                  className="w-full py-2.5 text-xs font-bold text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl flex items-center justify-center gap-2 transition-colors"
                >
                  <LogOut className="w-4 h-4 text-white" />
                  <span>{t("Logout from Account", "লগআউট করুন")}</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
