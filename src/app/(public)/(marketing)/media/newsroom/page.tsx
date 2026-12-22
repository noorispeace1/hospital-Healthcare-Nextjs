"use client";

import { ArrowLeft, Calendar, Newspaper, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Pagination from "@/components/ui/DataPagination";
import { NEWSROOM_ITEMS, type NewsroomItem } from "@/lib/products.data";

const categories = ["All", "Launch", "Milestone", "Research", "Event"] as const;
const ITEMS_PER_PAGE = 6;

export default function MediaNewsroomPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [activeItem, setActiveItem] = useState<NewsroomItem | null>(null);

  const filtered = NEWSROOM_ITEMS.filter(
    (item) => selectedCategory === "All" || item.category === selectedCategory,
  );
  const paginated = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  return (
    <div className="min-h-screen w-full bg-[#071a2b] text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/media"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14b8a6] hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Media Hub</span>
        </Link>

        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#14b8a6]/15 border border-[#14b8a6]/35 text-[#14b8a6] text-[11px] font-bold uppercase tracking-widest mb-4">
            <Newspaper className="w-3.5 h-3.5" />
            <span>Media</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-wide text-white">
            News<span className="text-[#14b8a6]">room</span>
          </h1>
          <p className="mt-3 text-sm text-white/75 leading-relaxed">
            Official announcements, pharmaceutical product launches, clinical
            research milestones, and healthcare community events.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setCurrentPage(1);
                }}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#0284c7] text-white border-[#0284c7]"
                    : "bg-white/5 text-white/80 border-white/20 hover:border-[#14b8a6]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginated.map((item) => (
            <article
              key={item.id}
              className="group rounded-3xl overflow-hidden bg-white/5 border border-white/10 hover:border-[#14b8a6]/50 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-48 overflow-hidden bg-[#0a2239]">
                {/* biome-ignore lint/performance/noImgElement: static local asset */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#071a2b]/90 text-[#14b8a6] border border-[#14b8a6]/40">
                  {item.category}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-1.5 text-[11px] text-[#14b8a6] font-medium">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{item.date}</span>
                </div>
                <h2 className="mt-2.5 text-base font-bold text-white leading-snug group-hover:text-[#14b8a6] transition-colors">
                  {item.title}
                </h2>
                <p className="mt-2 text-xs text-white/70 leading-relaxed flex-1">
                  {item.summary}
                </p>

                <button
                  type="button"
                  onClick={() => setActiveItem(item)}
                  className="mt-5 self-start px-5 py-2 rounded-full bg-[#0284c7] hover:bg-[#0d9488] text-xs font-semibold text-white transition-all cursor-pointer"
                >
                  Read full update
                </button>
              </div>
            </article>
          ))}
        </div>

        <Pagination
          currentPage={currentPage}
          totalItems={filtered.length}
          itemsPerPage={ITEMS_PER_PAGE}
          onPageChange={setCurrentPage}
          variant="dark"
          label="updates"
        />
      </div>

      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071a2b]/85 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-xl rounded-3xl overflow-hidden bg-[#0a2239] border border-[#14b8a6]/35 shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveItem(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#071a2b]/80 hover:bg-[#071a2b] text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="h-56 overflow-hidden">
              {/* biome-ignore lint/performance/noImgElement: static local asset */}
              <img
                src={activeItem.image}
                alt={activeItem.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8 text-white">
              <span className="inline-block px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#14b8a6]/15 text-[#14b8a6] border border-[#14b8a6]/30">
                {activeItem.category} • {activeItem.date}
              </span>
              <h3 className="mt-3 text-xl sm:text-2xl font-bold leading-snug">
                {activeItem.title}
              </h3>
              <p className="mt-3 text-sm text-white/80 leading-relaxed">
                {activeItem.summary}
              </p>
              <p className="mt-3 text-sm text-white/70 leading-relaxed">
                {activeItem.details}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
