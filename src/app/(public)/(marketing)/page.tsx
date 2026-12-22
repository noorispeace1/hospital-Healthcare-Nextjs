import FloatingChatBot from "@/components/modules/ai-assistant/FloatingChatBot";
import DoctorCtaSection from "@/components/modules/homepage/DoctorCtaSection";
import Hero from "@/components/modules/homepage/Hero";
import HowItWorksSection from "@/components/modules/homepage/HowItWorksSection";
import SpecialtiesSection from "@/components/modules/homepage/SpecialtiesSection";
import TopDoctorsSection from "@/components/modules/homepage/TopDoctorsSection";
import ProductsShowcase from "@/components/modules/products/ProductsShowcase";

export default function HomePage() {
  return (
    <div className="w-full min-h-screen flex flex-col relative bg-[#071a2b] text-white">
      {/* 1. Super Fast Hero Slider Banner */}
      <Hero />

      {/* 2. Explore Healthcare Pharmaceuticals Products (6 per page + pagination) */}
      <ProductsShowcase itemsPerPage={6} showViewAll />

      {/* 3. Top Medical Specialties Grid */}
      <SpecialtiesSection />

      {/* 3. Top-Rated Verified Specialists (Medicus Clinic Style) */}
      <TopDoctorsSection />

      {/* 4. How Sync Healthcare Works */}
      <HowItWorksSection />

      {/* 5. Doctor Recruitment & Expansion CTA */}
      <DoctorCtaSection />

      {/* 6. Floating AI Health Assistant Bot (Logo launcher + Popup Chatbot) */}
      <FloatingChatBot />
    </div>
  );
}
