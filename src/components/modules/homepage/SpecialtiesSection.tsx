import {
  ArrowRight,
  Baby,
  Bone,
  Brain,
  Eye,
  HeartPulse,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import Link from "next/link";

export default function SpecialtiesSection() {
  const specialties = [
    {
      name: "Cardiology",
      desc: "Heart disease, chest pain, hypertension & cardiovascular surgery.",
      doctors: "38+ Specialists",
      icon: HeartPulse,
    },
    {
      name: "Neurology",
      desc: "Brain, nerves, migraine, epilepsy & cognitive disorders.",
      doctors: "26+ Specialists",
      icon: Brain,
    },
    {
      name: "Orthopedics",
      desc: "Bone fractures, joint replacements, arthritis & spine care.",
      doctors: "32+ Specialists",
      icon: Bone,
    },
    {
      name: "Pediatrics",
      desc: "Child health, newborn care, growth tracking & vaccinations.",
      doctors: "45+ Specialists",
      icon: Baby,
    },
    {
      name: "Dermatology",
      desc: "Skin infections, eczema, acne, allergic reactions & laser care.",
      doctors: "29+ Specialists",
      icon: Sparkles,
    },
    {
      name: "Ophthalmology",
      desc: "Vision testing, cataract, glaucoma & laser eye treatment.",
      doctors: "22+ Specialists",
      icon: Eye,
    },
    {
      name: "Mental Health",
      desc: "Clinical psychology, anxiety, stress therapy & psychiatry.",
      doctors: "19+ Specialists",
      icon: Smile,
    },
    {
      name: "General Medicine",
      desc: "Primary consultations, diabetes, viral fevers & preventive health.",
      doctors: "60+ Specialists",
      icon: Stethoscope,
    },
  ];

  return (
    <section
      id="specialties"
      className="py-20 bg-[#071a2b] text-white border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-xl space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#14b8a6] uppercase tracking-widest">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Comprehensive Medical Care</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Explore Our Top Medical Specialties
            </h2>
            <p className="text-white/75 text-sm sm:text-base">
              Choose from diverse medical departments with verified doctors
              ready for in-person hospital visits or immediate video
              teleconsultations.
            </p>
          </div>

          <Link
            href="/specialties"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#14b8a6] hover:text-white group transition-colors"
          >
            <span>View All 30+ Specialties</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Specialties Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {specialties.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href="/specialties"
                className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#14b8a6]/60 hover:bg-white/10 transition-all duration-200 hover:-translate-y-1 cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0284c7]/20 border border-[#0284c7]/40 text-[#14b8a6] flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                  <Icon className="w-6 h-6" />
                </div>

                <div className="flex items-center justify-between gap-2 mb-1">
                  <h3 className="text-lg font-bold text-white group-hover:text-[#14b8a6] transition-colors">
                    {item.name}
                  </h3>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-white/10 text-white/85 whitespace-nowrap">
                    {item.doctors}
                  </span>
                </div>

                <p className="text-xs text-white/70 leading-relaxed mb-4">
                  {item.desc}
                </p>

                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#14b8a6] group-hover:translate-x-1 transition-transform">
                  <span>Consult Specialists</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
