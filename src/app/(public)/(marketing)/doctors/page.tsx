"use client";

import {
  Activity,
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Phone,
  Search,
  Sparkles,
  Star,
  Stethoscope,
  Video,
  X,
  Zap,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useId, useRef, useState } from "react";
import PublishedSlotCards from "@/components/modules/slots/PublishedSlotCards";
import Pagination from "@/components/ui/DataPagination";
import { doctorsData } from "@/data/doctors-data";
import { useAvailableTodayDoctors } from "@/hooks";

// Top Promotional Banner Slider Data (Matching Screenshot 5)
const promoBanners = [
  {
    id: "banner-1",
    tag: "NUTRITION & DIGESTION",
    titleBengali: "হজমের অস্বস্তি ছাড়াই",
    highlightBengali: "দুধের নিউট্রিশন পেতে বেছে নিন",
    subtext:
      "বিশেষজ্ঞ ডাক্তারদের অনুমোদিত ফর্মুলায় প্রতিদিনের হজম স্বাস্থ্য ও পুষ্টি নিশ্চিত করুন",
    badge: "LACTO REDUCED",
    badgeSub: "Filled Milk Powder",
    bgGradient: "from-amber-50 via-sky-50/40 to-blue-50/60",
    borderClass: "border-sky-100",
    image: "/images/specialists/milk-banner.jpg",
    ctaText: "পরামর্শ নিন",
    ctaLink: "/doctors/doc-8",
  },
  {
    id: "banner-2",
    tag: "INSTANT 24/7 CONSULTATION",
    titleBengali: "মাত্র ১০ মিনিটে সরাসরি",
    highlightBengali: "BMDC সার্টিফাইড ডাক্তারের পরামর্শ",
    subtext:
      "অনলাইন ভিডিও কলে অভিজ্ঞ বিশেষজ্ঞ চিকিৎসকের প্রেসক্রিপশন পান মুহূর্তের মধ্যে",
    badge: "24/7 ACTIVE",
    badgeSub: "Instant Telemedicine",
    bgGradient: "from-blue-50 via-indigo-50/40 to-cyan-50/60",
    borderClass: "border-blue-100",
    image: "/images/hero/slide-emergency.jpg",
    ctaText: "ডাক্তার খুঁজুন",
    ctaLink: "#popular-specialists",
  },
  {
    id: "banner-3",
    tag: "HOME DIAGNOSTIC CARE",
    titleBengali: "সর্বোচ্চ ৩০% কম খরচে",
    highlightBengali: "প্যাথলজি টেস্টের স্যাম্পল দিন ঘরে বসেই",
    subtext:
      "প্রশিক্ষিত মেডিকেল ল্যাব টেকনিশিয়ান আপনার বাড়ি থেকেই দ্রুত রক্ত ও ডায়াগনস্টিক স্যাম্পল সংগ্রহ করবে",
    badge: "30% OFF",
    badgeSub: "Home Sample Triage",
    bgGradient: "from-sky-50 via-teal-50/40 to-blue-50/60",
    borderClass: "border-sky-100",
    image: "/images/specialists/lab-sample.jpg",
    ctaText: "টেস্ট বুক করুন",
    ctaLink: "#lab-diagnostics",
  },
];

// Instant Consultation Offers (Matching Screenshot 5)
const instantOffers = [
  {
    id: "offer-mbbs",
    title: "Experienced MBBS Doctor",
    price: 149,
    originalPrice: null,
    doctorId: "doc-7",
    colorScheme: "blue",
    badge: "Primary Care",
    image: "/images/specialists/doc-7.jpg",
    isDark: false,
    availability: "Online Now",
  },
  {
    id: "offer-dengue",
    title: "Treatment For Dengue",
    price: 220,
    originalPrice: 280,
    doctorId: "doc-9",
    colorScheme: "sky",
    badge: "Fever Care",
    image: "/images/specialists/doc-9.jpg",
    isDark: false,
    availability: "Available Today",
  },
  {
    id: "offer-child",
    title: "Experienced Child Doctor",
    price: 249,
    originalPrice: null,
    doctorId: "doc-2",
    colorScheme: "cyan",
    badge: "Pediatrics",
    image: "/images/specialists/doc-child.jpg",
    isDark: false,
    availability: "Online Now",
  },
  {
    id: "offer-gyne",
    title: "Experienced Female Gyne Doctor",
    price: 249,
    originalPrice: null,
    doctorId: "doc-6",
    colorScheme: "rose",
    badge: "Women Health",
    image: "/images/specialists/doc-6.jpg",
    isDark: false,
    availability: "Available Now",
  },
  {
    id: "offer-skin",
    title: "Skin Disease Specialist",
    price: 399,
    originalPrice: null,
    doctorId: "doc-1",
    colorScheme: "slate",
    badge: "Dermatology",
    image: "/images/specialists/doc-1.jpg",
    isDark: true,
    timing: "Everyday 8 am to 11:59 pm",
    availability: "Online",
  },
  {
    id: "offer-psychiatry",
    title: "Sex & Mental Health Specialist",
    price: 399,
    originalPrice: null,
    doctorId: "doc-4",
    colorScheme: "slate",
    badge: "Psychiatry",
    image: "/images/specialists/doc-4.jpg",
    isDark: true,
    timing: "Everyday 8 am to 11:59 pm",
    availability: "Online",
  },
];

// Department filter chips
const departments = [
  "All",
  "Child Specialist",
  "Dermatologist",
  "Cardiologist",
  "Psychiatrist",
  "Orthopedist",
  "Gastroenterologist",
  "General Medicine",
];

function DoctorsConsultationContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const searchInputId = useId();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedDept, setSelectedDept] = useState("All");
  const [searchDropdownOpen, setSearchDropdownOpen] = useState(false);
  const [doctorsPage, setDoctorsPage] = useState(1);
  const [livePage, setLivePage] = useState(1);
  const ITEMS_PER_PAGE = 6;
  const searchBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = searchParams.get("q");
    if (q !== null) setSearchQuery(q);
  }, [searchParams]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(e.target as Node)
      ) {
        setSearchDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const specialistsScrollRef = useRef<HTMLDivElement>(null);
  const offersScrollRef = useRef<HTMLDivElement>(null);

  // Auto-advance banner every 6s
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % promoBanners.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const { data: availableTodayRes } = useAvailableTodayDoctors();
  const availableTodayDoctors = availableTodayRes?.data || [];

  const filteredLiveDoctors = availableTodayDoctors.filter((doc) => {
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      doc.name.toLowerCase().includes(q) ||
      doc.specialization.toLowerCase().includes(q) ||
      doc.qualifications.toLowerCase().includes(q);
    const matchesDept =
      selectedDept === "All" ||
      doc.specialization.toLowerCase().includes(selectedDept.toLowerCase());
    return matchesSearch && matchesDept;
  });

  const scrollSpecialists = (direction: "left" | "right") => {
    if (specialistsScrollRef.current) {
      const scrollAmount = 320;
      specialistsScrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const scrollOffers = (direction: "left" | "right") => {
    if (offersScrollRef.current) {
      const scrollAmount = 300;
      offersScrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  // Filtered doctors
  const filteredDoctors = doctorsData.filter((doc) => {
    const matchesSearch =
      searchQuery === "" ||
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.doctorCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.degrees.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDept =
      selectedDept === "All" ||
      doc.specialty.toLowerCase().includes(selectedDept.toLowerCase()) ||
      (selectedDept === "Child Specialist" &&
        doc.specialty.toLowerCase().includes("pediatrics")) ||
      (selectedDept === "General Medicine" &&
        doc.specialty.toLowerCase().includes("internal"));

    return matchesSearch && matchesDept;
  });

  // Reset pagination whenever filters change
  // biome-ignore lint/correctness/useExhaustiveDependencies: reset page on filter changes
  useEffect(() => {
    setDoctorsPage(1);
    setLivePage(1);
  }, [searchQuery, selectedDept]);

  const paginatedLiveDoctors = filteredLiveDoctors.slice(
    (livePage - 1) * ITEMS_PER_PAGE,
    livePage * ITEMS_PER_PAGE,
  );
  const paginatedDoctors = filteredDoctors.slice(
    (doctorsPage - 1) * ITEMS_PER_PAGE,
    doctorsPage * ITEMS_PER_PAGE,
  );

  return (
    <div className="w-full min-h-screen bg-[#071a2b] text-white pb-20">
      {/* 1. Compact Doctor Search & Filter Box (Underline search + boxed department filter) */}
      <section className="bg-[#071a2b]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="rounded-2xl border border-white/15 bg-[#0d263e] px-4 sm:px-6 py-3 flex flex-col md:flex-row items-stretch md:items-center gap-4 shadow-lg">
            {/* Underline-only Search Input with Logo/Icon & Live Search Dropdown */}
            <div ref={searchBoxRef} className="relative w-full md:flex-1">
              <label htmlFor={searchInputId} className="sr-only">
                Search doctor by name, specialty, code, or department
              </label>
              <div className="flex items-center gap-2.5 border-b-2 border-white/25 focus-within:border-[#14b8a6] transition-colors pb-1.5">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#14b8a6]/15 text-[#14b8a6] shrink-0">
                  <Search className="w-4 h-4" />
                </span>
                <input
                  id={searchInputId}
                  type="text"
                  value={searchQuery}
                  onFocus={() => setSearchDropdownOpen(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchDropdownOpen(true);
                  }}
                  placeholder="Search by doctor name, specialty, code or department..."
                  className="w-full bg-transparent border-0 outline-none focus:ring-0 text-sm text-white placeholder:text-white/50"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setSearchDropdownOpen(false);
                    }}
                    aria-label="Clear search"
                    className="p-1 text-white/60 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Instant Live Search Results Preview */}
              {searchDropdownOpen && searchQuery.trim().length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-2 z-30 rounded-xl bg-[#0d263e] border border-[#14b8a6]/35 shadow-2xl overflow-hidden max-h-72 overflow-y-auto">
                  {filteredDoctors.length > 0 ||
                  filteredLiveDoctors.length > 0 ? (
                    <div className="divide-y divide-white/10">
                      {filteredDoctors.slice(0, 6).map((doc) => (
                        <Link
                          key={doc.id}
                          href={`/doctors/${doc.id}`}
                          onClick={() => setSearchDropdownOpen(false)}
                          className="flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-white/10 transition-colors"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-white truncate">
                              {doc.name}
                            </p>
                            <p className="text-[11px] text-white/65 truncate">
                              {doc.specialty} • {doc.degrees}
                            </p>
                          </div>
                          <span className="shrink-0 text-[10px] font-bold text-[#14b8a6] bg-[#14b8a6]/15 px-2 py-0.5 rounded-full">
                            ৳{doc.fee}
                          </span>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <p className="px-4 py-3 text-xs text-white/60 text-center">
                      No doctors found for &ldquo;{searchQuery}&rdquo;
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Boxed Department Filter Dropdown */}
            <div className="flex items-center gap-2 shrink-0">
              <div className="relative w-full md:w-56">
                <select
                  aria-label="Filter by department"
                  value={selectedDept}
                  onChange={(e) => setSelectedDept(e.target.value)}
                  className="appearance-none w-full h-10 pl-3.5 pr-9 rounded-xl bg-[#091d31] border border-white/20 text-xs font-semibold text-white focus:outline-none focus:border-[#14b8a6] focus:ring-2 focus:ring-[#14b8a6]/25 cursor-pointer transition-all"
                >
                  {departments.map((dept) => (
                    <option
                      key={dept}
                      value={dept}
                      className="bg-[#071a2b] text-white"
                    >
                      {dept === "All" ? "All Departments" : dept}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-[#14b8a6] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              {(searchQuery || selectedDept !== "All") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedDept("All");
                  }}
                  className="h-10 px-3 rounded-xl border border-white/20 bg-white/5 text-xs font-semibold text-white/85 hover:border-[#14b8a6] hover:text-[#14b8a6] whitespace-nowrap cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-8">
        {/* 2. Top Promotional Ad Banner Carousel */}
        <section aria-label="Featured Health Campaigns">
          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0d263e] shadow-xl">
            {/* Slide Items */}
            <div className="relative h-44 sm:h-52 md:h-60 w-full overflow-hidden">
              {promoBanners.map((banner, index) => {
                const isActive = index === currentSlide;
                return (
                  <div
                    key={banner.id}
                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                      isActive
                        ? "opacity-100 z-10 pointer-events-auto"
                        : "opacity-0 z-0 pointer-events-none"
                    }`}
                  >
                    <div className="w-full h-full bg-gradient-to-r from-[#0d263e] via-[#103252] to-[#0a3c4a] flex items-center justify-between p-4 sm:p-8 relative">
                      {/* Left: Bengali Headline & Copy */}
                      <div className="max-w-xl z-10 space-y-2 sm:space-y-3">
                        <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#14b8a6] bg-[#14b8a6]/15 border border-[#14b8a6]/30 px-2.5 py-0.5 rounded-full">
                          <Sparkles className="w-3 h-3" />
                          {banner.tag}
                        </span>
                        <div className="space-y-0.5">
                          <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
                            {banner.titleBengali}
                          </h2>
                          <p className="text-lg sm:text-2xl md:text-3xl font-extrabold text-[#14b8a6] leading-tight">
                            {banner.highlightBengali}
                          </p>
                        </div>
                        <p className="text-xs sm:text-sm text-white/75 line-clamp-2 max-w-md hidden sm:block">
                          {banner.subtext}
                        </p>
                        <div className="pt-1">
                          <Link
                            href={banner.ctaLink}
                            className="inline-flex items-center gap-2 bg-[#0284c7] hover:bg-[#0d9488] text-white font-semibold text-xs sm:text-sm px-4 py-2 rounded-xl shadow-md transition-colors"
                          >
                            <span>{banner.ctaText}</span>
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                        </div>
                      </div>

                      {/* Right: Graphic / Product Mockup */}
                      <div className="hidden md:flex items-center justify-center relative w-72 h-48 flex-shrink-0">
                        <div className="relative w-full h-full rounded-xl overflow-hidden border border-white/15 shadow-lg">
                          <Image
                            src={banner.image}
                            alt={banner.highlightBengali}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 300px"
                            priority={index === 0}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Slider Arrow Controls */}
            <button
              type="button"
              onClick={() =>
                setCurrentSlide((prev) =>
                  prev === 0 ? promoBanners.length - 1 : prev - 1,
                )
              }
              className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-[#071a2b]/80 hover:bg-[#0284c7] border border-white/15 shadow-xs flex items-center justify-center text-white transition-all active:scale-95 cursor-pointer"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                setCurrentSlide((prev) => (prev + 1) % promoBanners.length)
              }
              className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-[#071a2b]/80 hover:bg-[#0284c7] border border-white/15 shadow-xs flex items-center justify-center text-white transition-all active:scale-95 cursor-pointer"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Slide Pagination Dots */}
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5">
              {promoBanners.map((banner, index) => (
                <button
                  key={banner.id}
                  type="button"
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    index === currentSlide
                      ? "w-6 bg-[#14b8a6]"
                      : "w-2 bg-white/30 hover:bg-white/60"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 3. "Popular Specialists" Section */}
        <section
          aria-labelledby="popular-specialists-heading"
          className="space-y-3.5"
        >
          {/* Section Header */}
          <div className="flex items-center justify-between">
            <div>
              <h2
                id="popular-specialists-heading"
                className="text-lg sm:text-xl font-bold text-white"
              >
                Popular Specialists
              </h2>
              <p className="text-xs text-white/65">
                Top rated BMDC certified medical consultants available right now
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href="/specialties"
                className="text-xs sm:text-sm font-semibold text-[#14b8a6] hover:text-white inline-flex items-center gap-1 group mr-2 transition-colors"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <button
                type="button"
                onClick={() => scrollSpecialists("left")}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/15 bg-[#0d263e] hover:bg-[#0284c7] flex items-center justify-center text-white shadow-xs transition-colors cursor-pointer"
                aria-label="Scroll left specialists"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollSpecialists("right")}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/15 bg-[#0d263e] hover:bg-[#0284c7] flex items-center justify-center text-white shadow-xs transition-colors cursor-pointer"
                aria-label="Scroll right specialists"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Doctors Horizontal Cards Container */}
          <div
            ref={specialistsScrollRef}
            className="flex items-stretch gap-3.5 overflow-x-auto pb-3 pt-1 scrollbar-none scroll-smooth -mx-4 px-4 sm:mx-0 sm:px-0"
          >
            {doctorsData.map((doc) => {
              return (
                <div
                  key={doc.id}
                  className="flex-none w-[270px] sm:w-[290px] bg-[#0d263e] hover:bg-[#11314f] border border-white/10 hover:border-[#14b8a6]/50 rounded-xl p-3.5 shadow-lg transition-all flex flex-col justify-between group"
                >
                  {/* Top Part: Image + Info */}
                  <div>
                    <div className="flex items-start gap-3">
                      {/* Avatar with Online Status */}
                      <div className="relative w-16 h-16 sm:w-18 sm:h-18 rounded-lg overflow-hidden bg-[#091d31] border border-white/10 flex-shrink-0">
                        <Image
                          src={doc.image}
                          alt={doc.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                          sizes="80px"
                        />
                        <span
                          className="absolute top-1 right-1 w-2.5 h-2.5 bg-[#14b8a6] rounded-full ring-2 ring-[#0d263e]"
                          title="Online & Ready for consultation"
                        />
                      </div>

                      {/* Doctor Name, Rating, Badge */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-xs sm:text-sm text-white truncate group-hover:text-[#14b8a6] transition-colors">
                          {doc.name}
                        </h3>

                        {/* Rating */}
                        <div className="flex items-center gap-1 mt-0.5 text-xs text-white/75">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400 flex-shrink-0" />
                          <span className="font-semibold text-white">
                            {doc.rating}
                          </span>
                          <span className="text-white/50 text-[11px]">
                            ({doc.reviewCount})
                          </span>
                        </div>

                        {/* Specialty Badge */}
                        <div className="mt-1.5">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-[#0284c7] text-white font-medium text-[10px] tracking-wide">
                            {doc.specialty}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Workplace / BMDC Number snippet */}
                    <div className="mt-2.5 pt-2 border-t border-white/10 text-[11px] text-white/65 flex items-center justify-between">
                      <span className="truncate">{doc.workplace}</span>
                      <span className="font-mono text-[10px] text-white/50">
                        {doc.bmdcNumber}
                      </span>
                    </div>
                  </div>

                  {/* Bottom Row: Experience, Fee & "See Doctor >" Action */}
                  <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <div className="text-[11px] font-semibold text-white/70">
                        {doc.totalExperience}
                      </div>
                      <div className="text-xs font-bold text-white">
                        ৳ {doc.fee}
                      </div>
                    </div>

                    <Link
                      href={`/doctors/${doc.id}`}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#14b8a6] hover:text-white group-hover:translate-x-0.5 transition-all"
                    >
                      <span>See Doctor</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. "Your Offers - Instant Consultation (24/7)" Section */}
        <section
          aria-labelledby="instant-offers-heading"
          className="space-y-3.5"
        >
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h2
                  id="instant-offers-heading"
                  className="text-lg sm:text-xl font-bold text-white"
                >
                  Your Offers – Instant Consultation (24/7)
                </h2>
                <span className="inline-flex items-center gap-1 bg-[#14b8a6]/15 border border-[#14b8a6]/30 text-[#14b8a6] text-[11px] font-semibold px-2 py-0.5 rounded-full">
                  <Zap className="w-3 h-3 fill-[#14b8a6]" />
                  Live 24/7
                </span>
              </div>
              <p className="text-xs text-white/65">
                Quality care one tap away with special subsidized consultation
                fees
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollOffers("left")}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/15 bg-[#0d263e] hover:bg-[#0284c7] flex items-center justify-center text-white shadow-xs transition-colors cursor-pointer"
                aria-label="Scroll left offers"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollOffers("right")}
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-white/15 bg-[#0d263e] hover:bg-[#0284c7] flex items-center justify-center text-white shadow-xs transition-colors cursor-pointer"
                aria-label="Scroll right offers"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Cohesive Navy/Teal Offer Cards Row */}
          <div
            ref={offersScrollRef}
            className="flex items-stretch gap-3.5 overflow-x-auto pb-3 pt-1 scrollbar-none scroll-smooth -mx-4 px-4 sm:mx-0 sm:px-0"
          >
            {instantOffers.map((offer) => (
              <div
                key={offer.id}
                className="flex-none w-[240px] sm:w-[260px] rounded-xl p-4 bg-[#0d263e] hover:bg-[#11314f] border border-white/10 hover:border-[#14b8a6]/50 text-white shadow-lg flex flex-col justify-between relative overflow-hidden transition-all"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="font-semibold text-[#14b8a6] uppercase tracking-wider text-[10px]">
                      {offer.badge}
                    </span>
                    <span className="bg-[#091d31] border border-white/10 px-2 py-0.5 rounded text-[10px] text-white/80 font-semibold">
                      {offer.availability}
                    </span>
                  </div>

                  <h3 className="font-bold text-sm text-white mt-0.5 line-clamp-1">
                    {offer.title}
                  </h3>

                  {offer.timing && (
                    <p className="text-[11px] text-white/60 mt-1 flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#14b8a6]" />
                      <span>{offer.timing}</span>
                    </p>
                  )}

                  {/* Price */}
                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-2xl font-black text-white">
                      ৳{offer.price}
                    </span>
                    {offer.originalPrice && (
                      <span className="text-xs text-white/45 line-through">
                        ৳{offer.originalPrice}
                      </span>
                    )}
                  </div>
                </div>

                {/* Doctor Thumbnail & CTA */}
                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-[#14b8a6]/50 shadow-xs">
                    <Image
                      src={offer.image}
                      alt={offer.title}
                      fill
                      className="object-cover"
                      sizes="40px"
                    />
                  </div>

                  <Link
                    href={`/doctors/${offer.doctorId}`}
                    className="bg-[#0284c7] hover:bg-[#0d9488] text-white font-semibold text-xs px-3 py-1.5 rounded-lg shadow-xs transition-colors inline-flex items-center gap-1"
                  >
                    <span>See Doctor</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Diagnostic Pathology Home Sample Collection Banner (Bottom Banner in Screenshot 5) */}
        <section id="lab-diagnostics" aria-label="Pathology and Lab Testing">
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-700 text-white p-5 sm:p-8 shadow-sm">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
              <div className="space-y-2 max-w-xl">
                <span className="inline-flex items-center gap-1.5 bg-white/20 text-white text-xs font-semibold px-2.5 py-0.5 rounded-full backdrop-blur-xs">
                  <Activity className="w-3.5 h-3.5" />
                  HOME SAMPLE COLLECTION
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  সর্বোচ্চ ৩০% কম খরচে প্যাথলজি টেস্টের
                  <br />
                  <span className="text-amber-300">স্যাম্পল দিন ঘরে বসেই</span>
                </h2>
                <p className="text-xs sm:text-sm text-sky-100">
                  দক্ষ ও প্রশিক্ষিত ল্যাব কর্মী আপনার বাসায় এসে রক্তের নমুনা সংগ্রহ করবে।
                  রিপোর্ট পাবেন সরাসরি অনলাইনে এবং অ্যাপে।
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <Link
                    href="/specialties"
                    className="bg-white hover:bg-slate-100 text-blue-700 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-xs transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>বুক করুন ডায়াগনস্টিক টেস্ট</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="tel:+8801700000000"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white/90 hover:text-white px-3 py-2"
                  >
                    <Phone className="w-4 h-4" />
                    <span>হটলাইন: 01700-000000</span>
                  </a>
                </div>
              </div>

              {/* Lab Visual */}
              <div className="relative w-64 sm:w-80 h-44 rounded-xl overflow-hidden border-2 border-white/20 shadow-md flex-shrink-0">
                <Image
                  src="/images/specialists/lab-sample.jpg"
                  alt="Pathology Sample Collection"
                  fill
                  className="object-cover"
                  sizes="320px"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 6. All Doctors Directory with Filtered List */}
        <section
          aria-labelledby="all-doctors-heading"
          className="space-y-4 pt-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3">
            <div>
              <h2
                id="all-doctors-heading"
                className="text-lg sm:text-xl font-bold text-white"
              >
                All Available Doctors (
                {filteredLiveDoctors.length + filteredDoctors.length})
              </h2>
              <p className="text-xs text-white/65">
                Book immediate video appointments or schedule physical hospital
                visits
              </p>
            </div>
            <div className="flex items-center gap-3">
              {searchQuery && (
                <span className="text-xs text-[#14b8a6] font-medium">
                  Filtering by: &ldquo;{searchQuery}&rdquo;
                </span>
              )}
              <Link
                href="/slots"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#14b8a6]/15 hover:bg-[#14b8a6]/25 text-[#14b8a6] text-xs font-bold border border-[#14b8a6]/35 transition-colors"
              >
                <span>Today&apos;s Live Slots</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Live Published Doctor Schedule Cards (Direct bKash Checkout) */}
          {filteredLiveDoctors.length > 0 && (
            <div className="space-y-3 pb-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#14b8a6]">
                <span className="w-2 h-2 rounded-full bg-[#14b8a6] animate-pulse" />
                <span>
                  Live Published Schedules Today ({filteredLiveDoctors.length})
                  — Instant bKash Checkout
                </span>
              </div>
              <PublishedSlotCards doctors={paginatedLiveDoctors} />
              <Pagination
                currentPage={livePage}
                totalItems={filteredLiveDoctors.length}
                itemsPerPage={ITEMS_PER_PAGE}
                onPageChange={setLivePage}
                variant="dark"
                label="live doctors"
              />
            </div>
          )}

          {filteredDoctors.length === 0 && filteredLiveDoctors.length === 0 ? (
            <div className="bg-[#0d263e] rounded-2xl border border-white/10 p-8 text-center space-y-3">
              <Stethoscope className="w-10 h-10 text-[#14b8a6] mx-auto" />
              <h3 className="font-bold text-white">
                No doctors found matching your query
              </h3>
              <p className="text-xs text-white/65 max-w-sm mx-auto">
                Try searching with doctor name, specialty, or clear active
                filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedDept("All");
                }}
                className="text-xs font-semibold text-[#14b8a6] hover:underline cursor-pointer"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {paginatedDoctors.map((doc) => (
                <div
                  key={doc.id}
                  className="bg-[#0d263e] hover:bg-[#11314f] border border-white/10 hover:border-[#14b8a6]/50 rounded-2xl p-4 shadow-lg transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-start gap-3.5">
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-[#091d31] border border-white/10 flex-shrink-0">
                        <Image
                          src={doc.image}
                          alt={doc.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform"
                          sizes="64px"
                        />
                        <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-[#14b8a6] rounded-full ring-2 ring-[#0d263e]" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <Link
                          href={`/doctors/${doc.id}`}
                          className="font-bold text-sm text-white truncate block group-hover:text-[#14b8a6] transition-colors"
                        >
                          {doc.name}
                        </Link>
                        <p className="text-[11px] text-white/65 truncate">
                          {doc.degrees}
                        </p>

                        <div className="mt-1.5 flex items-center gap-2">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-[#0284c7]/25 text-[#38bdf8] font-semibold text-[10px] border border-[#0284c7]/40">
                            {doc.specialty}
                          </span>
                          <div className="flex items-center gap-1 text-[11px] text-white/80">
                            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                            <span className="font-semibold">{doc.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-white/10 text-xs text-white/70 space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span>Experience:</span>
                        <span className="font-semibold text-white">
                          {doc.totalExperience}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span>Consultation Fee:</span>
                        <span className="font-bold text-white">
                          ৳ {doc.fee} (inc. VAT)
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2">
                    <Link
                      href={`/checkout?doctor=${encodeURIComponent(doc.specialty)}`}
                      className="flex-1 py-2 text-center rounded-xl bg-[#0284c7] hover:bg-[#0d9488] text-white text-xs font-semibold shadow-xs transition-colors"
                    >
                      Book Appointment
                    </Link>
                    <Link
                      href={`/doctors/${doc.id}`}
                      className="px-3 py-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold transition-colors flex items-center gap-1"
                      title="View Doctor Profile"
                    >
                      <Video className="w-3.5 h-3.5 text-[#14b8a6]" />
                      <span>Profile</span>
                    </Link>
                  </div>
                </div>
                ))}
              </div>
              <Pagination
                currentPage={doctorsPage}
                totalItems={filteredDoctors.length}
                itemsPerPage={ITEMS_PER_PAGE}
                onPageChange={setDoctorsPage}
                variant="dark"
                label="doctors"
              />
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export default function DoctorsConsultationPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#071a2b] flex items-center justify-center text-sm text-white/70">
          Loading doctors...
        </div>
      }
    >
      <DoctorsConsultationContent />
    </Suspense>
  );
}
