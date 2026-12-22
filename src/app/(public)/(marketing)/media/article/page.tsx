"use client";

import { ArrowLeft, BookOpen, Clock, Stethoscope, User, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import Pagination from "@/components/ui/DataPagination";
import { ARTICLE_ITEMS, type ArticleItem } from "@/lib/products.data";

const categories = [
  "All",
  "Digestive Health",
  "Heart Care",
  "Pediatrics",
  "Wellness",
] as const;
const ITEMS_PER_PAGE = 6;

export default function MediaArticlePage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [activeArticle, setActiveArticle] = useState<ArticleItem | null>(null);

  const filtered = ARTICLE_ITEMS.filter(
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
            <BookOpen className="w-3.5 h-3.5" />
            <span>Media</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-wide text-white">
            Art<span className="text-[#14b8a6]">icle</span>
          </h1>
          <p className="mt-3 text-sm text-white/75 leading-relaxed">
            Evidence-based health guides written and reviewed by BMDC-certified
            specialists to help you make informed medical decisions.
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
          {paginated.map((article) => (
            <article
              key={article.id}
              className="group rounded-3xl overflow-hidden bg-white/5 border border-white/10 hover:border-[#14b8a6]/50 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-48 overflow-hidden bg-[#0a2239]">
                {/* biome-ignore lint/performance/noImgElement: static local asset */}
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#071a2b]/90 text-[#14b8a6] border border-[#14b8a6]/40">
                  {article.category}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#14b8a6]">
                  <span className="inline-flex items-center gap-1">
                    <User className="w-3.5 h-3.5" />
                    {article.author}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {article.readTime}
                  </span>
                </div>

                <h2 className="mt-2.5 text-base font-bold text-white leading-snug group-hover:text-[#14b8a6] transition-colors">
                  {article.title}
                </h2>
                <p className="mt-2 text-xs text-white/70 leading-relaxed flex-1">
                  {article.excerpt}
                </p>

                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="mt-5 self-start px-5 py-2 rounded-full bg-[#0284c7] hover:bg-[#0d9488] text-xs font-semibold text-white transition-all cursor-pointer"
                >
                  Read article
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
          label="articles"
        />
      </div>

      {activeArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071a2b]/85 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-xl rounded-3xl overflow-hidden bg-[#0a2239] border border-[#14b8a6]/35 shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#071a2b]/80 hover:bg-[#071a2b] text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="h-52 overflow-hidden">
              {/* biome-ignore lint/performance/noImgElement: static local asset */}
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 sm:p-8 text-white">
              <span className="inline-block px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#14b8a6]/15 text-[#14b8a6] border border-[#14b8a6]/30">
                {activeArticle.category} • {activeArticle.readTime}
              </span>
              <h3 className="mt-3 text-xl sm:text-2xl font-bold leading-snug">
                {activeArticle.title}
              </h3>
              <p className="mt-2 text-xs text-[#14b8a6]">
                By {activeArticle.author} ({activeArticle.role}) •{" "}
                {activeArticle.date}
              </p>
              <p className="mt-4 text-sm text-white/80 leading-relaxed">
                {activeArticle.excerpt}
              </p>
              <p className="mt-3 text-sm text-white/70 leading-relaxed">
                {activeArticle.content}
              </p>

              <Link
                href="/doctors"
                onClick={() => setActiveArticle(null)}
                className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0284c7] hover:bg-[#0d9488] text-xs font-bold text-white transition-all"
              >
                <Stethoscope className="w-3.5 h-3.5" />
                <span>Book a Specialist</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
