"use client";

import {
  Activity,
  ArrowRight,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Stethoscope,
  UserCheck,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useId, useState } from "react";

interface SlideData {
  id: number;
  title: string;
  titleLines: string[];
  subtitle: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  image: string;
  video: string;
  accentColor: string;
  buttonBorder: string;
}

const SLIDE_INTERVAL_MS = 5000;

const slides: SlideData[] = [
  {
    id: 1,
    title: "HEALTHCARE FOR KIDS",
    titleLines: ["HEALTHCARE", "FOR KIDS"],
    subtitle: "A holistic approach to pediatric care!",
    description:
      "The health of your child comes down to many little things. Our dedicated pediatric specialists provide gentle, comprehensive care from infancy to adolescence.",
    buttonText: "CHECK OUT SERVICES",
    buttonLink: "#specialties",
    image: "/images/hero/slide-pediatric-2.jpg",
    video: "/videos/hospital-hero.mp4",
    accentColor: "#14b8a6",
    buttonBorder:
      "border-[#14b8a6] text-white hover:bg-[#14b8a6] hover:text-[#071a2b]",
  },
  {
    id: 2,
    title: "24/7 EMERGENCY CARE",
    titleLines: ["24/7", "EMERGENCY", "CARE"],
    subtitle: "Immediate attention when every second counts",
    description:
      "Our rapid response trauma center, certified acute emergency physicians, and fully equipped resuscitation suites stand ready round-the-clock for critical healthcare needs.",
    buttonText: "EMERGENCY SERVICES",
    buttonLink: "/doctors",
    image: "/images/hero/slide-emergency.jpg",
    video: "/videos/hospital-emergency.mp4",
    accentColor: "#0284c7",
    buttonBorder:
      "border-[#0284c7] text-white hover:bg-[#0284c7] hover:text-white",
  },
  {
    id: 3,
    title: "MODERN DIAGNOSTICS",
    titleLines: ["MODERN", "DIAGNOSTICS"],
    subtitle: "Precision testing with AI-assisted accuracy",
    description:
      "Experience next-generation clinical testing: high-tesla MRI, 128-slice CT scans, automated molecular biology, and digital pathology with same-day secure results.",
    buttonText: "EXPLORE LAB TESTS",
    buttonLink: "#how-it-works",
    image: "/images/hero/slide-diagnostics.jpg",
    video: "/videos/hospital-diagnostics.mp4",
    accentColor: "#14b8a6",
    buttonBorder:
      "border-[#14b8a6] text-white hover:bg-[#14b8a6] hover:text-[#071a2b]",
  },
];

const ribbonCards = [
  {
    id: "departments",
    title: "DEPARTMENTS",
    subtitle: "The Backbone of our Clinic",
    link: "#specialties",
    bgColor: "bg-[#0284c7] hover:bg-[#0369a1]",
    icon: Stethoscope,
  },
  {
    id: "services",
    title: "MEDICAL SERVICES",
    subtitle: "A list of all available",
    link: "#how-it-works",
    bgColor: "bg-[#0d9488] hover:bg-[#0f766e]",
    icon: Activity,
  },
  {
    id: "find-doctor",
    title: "FIND A DOCTOR",
    subtitle: "All our staff by department",
    link: "/doctors",
    bgColor: "bg-[#0284c7] hover:bg-[#0369a1]",
    icon: UserCheck,
  },
  {
    id: "appointment",
    title: "REQUEST AN APPOINTMENT",
    subtitle: "Call us or fill in a form",
    link: "/appointments",
    bgColor: "bg-[#0d9488] hover:bg-[#0f766e]",
    icon: CalendarCheck,
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const slideHeadingId = useId();

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, SLIDE_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  return (
    <section
      className="relative w-full overflow-hidden select-none bg-[#071a2b]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label="Hospital Featured Slides"
    >
      {/* 1. Main Video-Masked Headline Slider Stage */}
      <div className="relative w-full h-[540px] sm:h-[600px] md:h-[650px] lg:h-[700px] bg-[#071a2b] overflow-hidden">
        {slides.map((slide, index) => {
          const isActive = index === currentSlide;

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 flex items-center bg-[#071a2b] isolate transition-all duration-700 ease-out ${
                isActive
                  ? "opacity-100 z-10 pointer-events-auto"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              {/* Main Content Container (no z-index/opacity here so mix-blend-screen blends onto #160a2c) */}
              <div className="relative w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pt-10 pb-24 sm:pt-12 sm:pb-28 lg:pb-32">
                <div className="max-w-5xl">
                  {/* Knockout Video-Inside-Text Headline */}
                  <div className="relative inline-block overflow-hidden mix-blend-screen">
                    <video
                      className="absolute inset-0 w-full h-full object-cover brightness-[0.88] contrast-[1.3] saturate-[1.35] pointer-events-none"
                      src={slide.video}
                      poster={slide.image}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload={index === 0 ? "auto" : "metadata"}
                      aria-hidden="true"
                    />

                    {/* Solid black mask with pure white text punches video cleanly through letters */}
                    <div className="relative z-10 bg-black mix-blend-multiply py-1 pr-2">
                      <h1
                        id={`${slideHeadingId}-${slide.id}`}
                        aria-label={slide.title}
                        className="font-black uppercase text-white tracking-[-0.035em] leading-[0.88] text-[clamp(2.85rem,9vw,7.4rem)]"
                        style={{
                          fontFamily:
                            'var(--font-geist-sans), "Arial Black", "Inter", system-ui, sans-serif',
                        }}
                      >
                        {slide.titleLines.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </h1>
                    </div>
                  </div>

                  {/* Subtitle & Existing Banner Description */}
                  <div
                    className={`mt-6 sm:mt-8 max-w-2xl space-y-2.5 transition-all duration-700 delay-150 ${
                      isActive
                        ? "translate-y-0 opacity-100"
                        : "translate-y-4 opacity-0"
                    }`}
                  >
                    <p className="text-base sm:text-lg md:text-xl font-semibold text-white tracking-wide">
                      {slide.subtitle}
                    </p>
                    <p className="text-xs sm:text-sm md:text-base text-slate-300/95 leading-relaxed">
                      {slide.description}
                    </p>
                  </div>

                  {/* Existing Banner CTA Button */}
                  <div
                    className={`mt-7 sm:mt-8 flex flex-wrap items-center gap-4 transition-all duration-700 delay-200 ${
                      isActive
                        ? "translate-y-0 opacity-100"
                        : "translate-y-4 opacity-0"
                    }`}
                  >
                    <Link
                      href={slide.buttonLink}
                      tabIndex={isActive ? 0 : -1}
                      className={`group inline-flex items-center justify-center gap-2 px-7 py-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] rounded-full border-2 bg-transparent transition-all duration-300 shadow-lg active:scale-95 ${slide.buttonBorder}`}
                    >
                      <span>{slide.buttonText}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* 2. Navigation Chevrons */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous Slide"
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-25 w-9 sm:w-10 h-12 sm:h-14 flex items-center justify-center bg-white/5 hover:bg-white/15 border border-white/10 text-white rounded-full transition-all backdrop-blur-xs cursor-pointer group"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next Slide"
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-25 w-9 sm:w-10 h-12 sm:h-14 flex items-center justify-center bg-white/5 hover:bg-white/15 border border-white/10 text-white rounded-full transition-all backdrop-blur-xs cursor-pointer group"
        >
          <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
        </button>

        {/* Subtle 5-second auto-slide progress bar */}
        <div className="absolute inset-x-0 top-0 h-[3px] bg-white/5 z-25 overflow-hidden">
          <div
            key={`${currentSlide}-${isPaused ? "paused" : "running"}`}
            className="h-full origin-left"
            style={{
              backgroundColor: slides[currentSlide].accentColor,
              animation: isPaused
                ? "none"
                : `heroProgress ${SLIDE_INTERVAL_MS}ms linear forwards`,
              width: isPaused ? "100%" : undefined,
              opacity: isPaused ? 0.5 : 0.9,
            }}
          />
        </div>
      </div>

      {/* 3. Bottom Folded Origami Ribbon Bar (all existing banner cards preserved) */}
      <div className="relative z-30 w-full max-w-6xl mx-auto px-4 -mt-16 sm:-mt-20 lg:-mt-24 pb-8 sm:pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 shadow-2xl rounded-sm overflow-hidden">
          {ribbonCards.map((card, idx) => {
            const Icon = card.icon;
            const clipClass =
              idx % 2 === 0
                ? "lg:[clip-path:polygon(0_12px,100%_0,100%_100%,0_100%)]"
                : "lg:[clip-path:polygon(0_0,100%_12px,100%_100%,0_100%)]";

            return (
              <Link
                key={card.id}
                href={card.link}
                className={`group relative flex flex-col items-center justify-center text-center p-6 sm:p-7 md:p-8 text-white transition-all duration-300 ${card.bgColor} ${clipClass} pt-8 sm:pt-9 lg:pt-10 hover:-translate-y-1 shadow-inner`}
              >
                <div className="absolute inset-x-0 top-0 h-1.5 bg-black/15 pointer-events-none" />

                <div className="mb-3.5 transform transition-transform duration-300 group-hover:scale-110 drop-shadow-md">
                  <Icon className="w-9 h-9 text-white" />
                </div>

                <h3 className="text-xs sm:text-sm md:text-base font-extrabold uppercase tracking-wide text-white drop-shadow-xs">
                  {card.title}
                </h3>

                <p className="mt-1 text-xs text-white/90 font-light leading-snug max-w-[180px]">
                  {card.subtitle}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
