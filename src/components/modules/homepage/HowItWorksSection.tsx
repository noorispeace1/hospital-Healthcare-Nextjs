import Link from "next/link";
import {
  Search,
  CalendarCheck,
  Video,
  FileText,
  Clock,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

export default function HowItWorksSection() {
  const steps = [
    {
      step: "01",
      title: "Find & Match Specialist",
      desc: "Search by specialty, doctor name, symptoms, or let SyncAI triage guide you to the exact medical department.",
      icon: Search,
      badge: "Instant Search",
    },
    {
      step: "02",
      title: "Pick Your Date & Slot",
      desc: "View real-time doctor availability calendars. Choose in-person hospital visits or live HD video consultation.",
      icon: CalendarCheck,
      badge: "Synchronized Slots",
    },
    {
      step: "03",
      title: "Consult & Receive Care",
      desc: "Meet your physician, discuss health concerns, and immediately download verified digital e-prescriptions in your dashboard.",
      icon: Video,
      badge: "Digital Prescriptions",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="py-20 bg-[#071a2b] text-white border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#14b8a6] uppercase tracking-widest">
            <Clock className="w-3.5 h-3.5" />
            <span>Simple & Seamless</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            How Sync Healthcare Works
          </h2>
          <p className="text-white/75 text-sm sm:text-base">
            Book trusted medical consultations in 3 quick steps without waiting
            in clinic queues.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="relative rounded-2xl bg-white/5 border border-white/10 p-8 flex flex-col justify-between hover:border-[#14b8a6]/60 hover:bg-white/10 transition-all duration-200 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-black text-white/25 group-hover:text-[#14b8a6] transition-colors">
                      {item.step}
                    </span>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#14b8a6]/15 text-[#14b8a6] border border-[#14b8a6]/30">
                      {item.badge}
                    </span>
                  </div>

                  <div className="w-12 h-12 rounded-xl bg-[#0284c7] text-white flex items-center justify-center mb-5 shadow-md shadow-[#0284c7]/25 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2">
                    {item.title}
                  </h3>

                  <p className="text-sm text-white/75 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs font-bold text-[#14b8a6]">
                  <ShieldCheck className="w-4 h-4 text-[#14b8a6]" />
                  <span>Guaranteed Quality Care</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 rounded-3xl bg-gradient-to-r from-[#0284c7] to-[#0d9488] p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-2xl font-bold">
              Ready to schedule your consultation?
            </h3>
            <p className="text-white/90 text-sm max-w-xl">
              Create your patient account in under 60 seconds and experience the
              future of connected healthcare.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/register"
              className="px-6 py-3 rounded-xl bg-white text-[#071a2b] font-bold text-sm hover:bg-white/90 shadow-md transition-all hover:scale-105 active:scale-95"
            >
              Get Started Free
            </Link>
            <Link
              href="/login"
              className="px-5 py-3 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm border border-white/30 transition-all"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
