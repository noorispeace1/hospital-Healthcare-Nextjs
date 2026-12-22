"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface DataPaginationProps {
  currentPage: number;
  totalItems: number;
  itemsPerPage?: number;
  onPageChange: (page: number) => void;
  variant?: "dark" | "light";
  label?: string;
}

export default function DataPagination({
  currentPage,
  totalItems,
  itemsPerPage = 6,
  onPageChange,
  variant = "dark",
  label = "items",
}: DataPaginationProps) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  if (totalPages <= 1) return null;

  const startIdx = (currentPage - 1) * itemsPerPage + 1;
  const endIdx = Math.min(currentPage * itemsPerPage, totalItems);

  const getPages = () => {
    const pages: (number | "dots")[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
      return pages;
    }

    pages.push(1);
    if (currentPage > 3) pages.push("dots");
    const start = Math.max(2, currentPage - 1);
    const end = Math.min(totalPages - 1, currentPage + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    if (currentPage < totalPages - 2) pages.push("dots");
    pages.push(totalPages);
    return pages;
  };

  const isDark = variant === "dark";

  return (
    <div
      className={`mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t ${
        isDark ? "border-white/10" : "border-slate-200 dark:border-zinc-800"
      }`}
    >
      <p
        className={`text-xs font-medium ${
          isDark ? "text-white/70" : "text-slate-500 dark:text-zinc-400"
        }`}
      >
        Showing{" "}
        <span
          className={`font-bold ${
            isDark ? "text-white" : "text-slate-900 dark:text-white"
          }`}
        >
          {startIdx}–{endIdx}
        </span>{" "}
        of{" "}
        <span
          className={`font-bold ${
            isDark ? "text-white" : "text-slate-900 dark:text-white"
          }`}
        >
          {totalItems}
        </span>{" "}
        {label}
      </p>

      <nav
        aria-label="Pagination"
        className="flex items-center gap-1.5 flex-wrap justify-center"
      >
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          aria-label="Previous page"
          className={`inline-flex items-center gap-1 px-3 h-9 rounded-full text-xs font-semibold border transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
            isDark
              ? "border-white/20 bg-white/5 text-white hover:border-[#14b8a6] hover:bg-[#14b8a6]/15"
              : "border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-200 hover:border-[#0284c7] hover:text-[#0284c7]"
          }`}
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Prev</span>
        </button>

        {getPages().map((p, idx) =>
          p === "dots" ? (
            <span
              // biome-ignore lint/suspicious/noArrayIndexKey: static ellipsis marker
              key={`dots-${idx}`}
              className={`px-2 text-xs ${
                isDark ? "text-white/50" : "text-slate-400"
              }`}
            >
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              aria-current={currentPage === p ? "page" : undefined}
              className={`min-w-9 h-9 px-3 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                currentPage === p
                  ? "bg-[#0284c7] border-[#0284c7] text-white shadow-md shadow-[#0284c7]/30"
                  : isDark
                    ? "border-white/15 bg-white/5 text-white/85 hover:border-[#14b8a6] hover:bg-[#14b8a6]/15 hover:text-white"
                    : "border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 hover:border-[#0284c7] hover:text-[#0284c7]"
              }`}
            >
              {p}
            </button>
          ),
        )}

        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          aria-label="Next page"
          className={`inline-flex items-center gap-1 px-3 h-9 rounded-full text-xs font-semibold border transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
            isDark
              ? "border-white/20 bg-white/5 text-white hover:border-[#14b8a6] hover:bg-[#14b8a6]/15"
              : "border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-200 hover:border-[#0284c7] hover:text-[#0284c7]"
          }`}
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </nav>
    </div>
  );
}
