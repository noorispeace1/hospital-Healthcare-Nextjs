"use client";

import { ArrowLeft, Images, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Pagination from "@/components/ui/DataPagination";
import { GALLERY_ITEMS, type GalleryItem } from "@/lib/products.data";

const categories = [
  "All",
  "Facilities",
  "Diagnostics",
  "Care",
  "Specialists",
] as const;
const ITEMS_PER_PAGE = 6;

export default function MediaGalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  const filtered = GALLERY_ITEMS.filter(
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
            <Images className="w-3.5 h-3.5" />
            <span>Media</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-wide text-white">
            Gal<span className="text-[#14b8a6]">lery</span>
          </h1>
          <p className="mt-3 text-sm text-white/75 leading-relaxed">
            Explore our diagnostic suites, modern clinical spaces, emergency
            care teams, and medical specialists.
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

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginated.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActivePhoto(item)}
              className="group relative text-left rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-[#14b8a6]/60 transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-60 overflow-hidden bg-[#0a2239]">
                {/* biome-ignore lint/performance/noImgElement: static local asset */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071a2b]/95 via-[#071a2b]/20 to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#071a2b]/85 text-[#14b8a6] border border-[#14b8a6]/40">
                  {item.category}
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h2 className="text-sm font-bold text-white leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-[11px] text-white/75 mt-1 line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        <Pagination
          currentPage={currentPage}
          totalItems={filtered.length}
          itemsPerPage={ITEMS_PER_PAGE}
          onPageChange={setCurrentPage}
          variant="dark"
          label="photos"
        />
      </div>

      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071a2b]/85 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-2xl rounded-3xl overflow-hidden bg-[#0a2239] border border-[#14b8a6]/35 shadow-2xl">
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#071a2b]/80 hover:bg-[#071a2b] text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="max-h-[70vh] overflow-hidden bg-black">
              {/* biome-ignore lint/performance/noImgElement: static local asset */}
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="p-5 sm:p-6">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#14b8a6]">
                {activePhoto.category}
              </span>
              <h3 className="mt-1 text-lg font-bold text-white">
                {activePhoto.title}
              </h3>
              <p className="mt-1 text-xs text-white/75">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
