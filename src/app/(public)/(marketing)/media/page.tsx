import { ArrowRight, BookOpen, Images, Newspaper } from "lucide-react";
import Link from "next/link";

const mediaSections = [
  {
    title: "Newsroom",
    desc: "Official press releases, pharmaceutical product launches, hospital milestones, and community health updates.",
    href: "/media/newsroom",
    icon: Newspaper,
    cta: "Explore Newsroom",
  },
  {
    title: "Article",
    desc: "Doctor-reviewed medical articles, safe medication guides, heart health habits, and pediatric wellness insights.",
    href: "/media/article",
    icon: BookOpen,
    cta: "Read Articles",
  },
  {
    title: "Gallery",
    desc: "Tour our advanced diagnostics laboratories, surgical wings, pediatric suites, and specialist medical teams.",
    href: "/media/gallery",
    icon: Images,
    cta: "View Gallery",
  },
];

export default function MediaPage() {
  return (
    <div className="min-h-screen w-full bg-[#071a2b] text-white py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#14b8a6]/15 border border-[#14b8a6]/35 text-[#14b8a6] text-[11px] font-bold uppercase tracking-widest mb-4">
            <Newspaper className="w-3.5 h-3.5" />
            <span>Sync Healthcare Media</span>
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-wide text-white">
            Media <span className="text-[#14b8a6]">Hub</span>
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/75 leading-relaxed">
            Stay connected with our latest newsroom releases, expert medical
            articles, and visual gallery of our hospital facilities.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {mediaSections.map((section) => {
            const Icon = section.icon;
            return (
              <Link
                key={section.href}
                href={section.href}
                className="group p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-[#14b8a6]/60 hover:bg-white/10 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-[#0284c7]/20 border border-[#0284c7]/40 text-[#14b8a6] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h2 className="text-xl font-bold text-white group-hover:text-[#14b8a6] transition-colors">
                    {section.title}
                  </h2>
                  <p className="mt-2.5 text-sm text-white/70 leading-relaxed">
                    {section.desc}
                  </p>
                </div>

                <div className="mt-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#14b8a6]">
                  <span>{section.cta}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
