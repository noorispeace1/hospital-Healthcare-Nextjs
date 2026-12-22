"use client";

import {
  ArrowRight,
  Bot,
  ChevronDown,
  FlaskConical,
  Pill,
  Search,
  ShieldAlert,
  Stethoscope,
  X,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  DOSAGE_FORMS,
  PHARMA_PRODUCTS,
  type PharmaProduct,
  THERAPEUTIC_CLASSES,
} from "@/lib/products.data";
import Pagination from "@/components/ui/DataPagination";

function ProductArtwork({ product }: { product: PharmaProduct }) {
  if (product.boxStyle === "tall") {
    return (
      <div className="relative flex items-end justify-center w-full h-full pt-4">
        <div
          className="w-16 h-28 rounded-md shadow-xl border border-white/70 bg-white flex flex-col justify-between p-2 -rotate-3 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-1"
          style={{
            background:
              "linear-gradient(145deg, #ffffff 0%, #f1f5f9 65%, #e2e8f0 100%)",
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="w-2 h-8 rounded-full"
              style={{ backgroundColor: product.primaryColor }}
            />
            <span
              className="text-[10px] font-black tracking-tighter leading-none"
              style={{ color: product.primaryColor }}
            >
              {product.code}
            </span>
          </div>
          <div className="space-y-1">
            <div
              className="h-1.5 w-full rounded-full"
              style={{ backgroundColor: product.accentColor }}
            />
            <div className="h-1 w-4/5 rounded-full bg-slate-300" />
            <div className="text-[8px] font-bold text-slate-600 truncate">
              {product.dosage}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (product.boxStyle === "duo") {
    return (
      <div className="relative flex items-end justify-center gap-1.5 w-full h-full pt-6">
        <div
          className="w-11 h-24 rounded-md shadow-lg border border-white/80 bg-white p-1.5 flex flex-col justify-between transition-transform duration-300 group-hover:-translate-y-1"
          style={{
            background: "linear-gradient(160deg, #ffffff 0%, #e0f2fe 100%)",
          }}
        >
          <div
            className="w-full h-2 rounded-xs"
            style={{ backgroundColor: product.primaryColor }}
          />
          <span
            className="text-[9px] font-black text-center"
            style={{ color: product.primaryColor }}
          >
            {product.code}
          </span>
          <div
            className="w-full h-4 rounded-xs"
            style={{ backgroundColor: product.accentColor }}
          />
        </div>
        <div className="w-14 h-12 rounded-md shadow-lg border border-white/80 bg-white p-1.5 flex flex-col justify-between transition-transform duration-300 group-hover:translate-y-0.5">
          <div
            className="h-1.5 w-3/4 rounded-full"
            style={{ backgroundColor: product.primaryColor }}
          />
          <div className="flex items-center gap-1">
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: product.accentColor }}
            />
            <span className="h-1 flex-1 rounded-full bg-slate-300" />
          </div>
        </div>
      </div>
    );
  }

  if (product.boxStyle === "box") {
    return (
      <div className="relative flex items-end justify-center w-full h-full pt-4">
        <div className="w-18 h-26 rounded-md shadow-xl border border-white/80 bg-white p-2 flex flex-col justify-between rotate-3 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-0">
          <div
            className="h-3 w-full rounded-xs flex items-center px-1.5"
            style={{ backgroundColor: product.primaryColor }}
          >
            <span className="text-[7px] font-bold text-white uppercase tracking-wider">
              RX
            </span>
          </div>
          <div className="text-center">
            <div
              className="text-sm font-black tracking-tight"
              style={{ color: product.primaryColor }}
            >
              {product.code}
            </div>
            <div className="text-[7px] font-semibold text-slate-500 uppercase">
              {product.dosage}
            </div>
          </div>
          <div
            className="h-2 w-full rounded-full"
            style={{ backgroundColor: product.accentColor }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex items-end justify-center w-full h-full pt-8">
      <div className="relative w-24 h-16">
        <div className="absolute -top-3 left-1 w-16 h-11 rounded-md bg-white border border-white/80 shadow-md p-1.5 flex flex-col justify-between -rotate-6 transition-transform duration-300 group-hover:-rotate-12">
          <div
            className="h-1.5 w-full rounded-full"
            style={{ backgroundColor: product.primaryColor }}
          />
          <div className="text-[8px] font-black text-slate-700">
            {product.code}
          </div>
        </div>
        <div className="absolute bottom-0 right-1 w-18 h-12 rounded-md bg-gradient-to-br from-white to-slate-100 border border-white shadow-xl p-1.5 flex flex-col justify-between transition-transform duration-300 group-hover:translate-x-1">
          <div
            className="h-2 w-full rounded-xs"
            style={{ backgroundColor: product.accentColor }}
          />
          <div className="flex items-center justify-between">
            <span
              className="text-[9px] font-black"
              style={{ color: product.primaryColor }}
            >
              {product.code}
            </span>
            <span className="text-[7px] font-semibold text-slate-500">
              {product.dosage}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ProductsShowcaseProps {
  itemsPerPage?: number;
  showViewAll?: boolean;
  headingLevel?: "h1" | "h2";
}

export default function ProductsShowcase({
  itemsPerPage = 6,
  showViewAll = false,
  headingLevel = "h2",
}: ProductsShowcaseProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTherapeutic, setSelectedTherapeutic] = useState("All");
  const [selectedDosage, setSelectedDosage] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [activeProduct, setActiveProduct] = useState<PharmaProduct | null>(
    null,
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PHARMA_PRODUCTS.filter((product) => {
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.generic.toLowerCase().includes(q) ||
        product.therapeutic.toLowerCase().includes(q) ||
        product.dosage.toLowerCase().includes(q);
      const matchesTherapeutic =
        selectedTherapeutic === "All" ||
        product.therapeutic === selectedTherapeutic;
      const matchesDosage =
        selectedDosage === "All" || product.dosage === selectedDosage;

      return matchesQuery && matchesTherapeutic && matchesDosage;
    });
  }, [searchQuery, selectedTherapeutic, selectedDosage]);

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage, itemsPerPage]);

  const HeadingTag = headingLevel;

  return (
    <section
      id="products"
      className="relative w-full overflow-hidden py-20 sm:py-24 px-4 sm:px-6 lg:px-8 text-white bg-[#071a2b]"
    >
      {/* Subtle decorative semi-circular horizon arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 w-[560px] sm:w-[760px] h-[560px] sm:h-[760px] rounded-full border-t border-[#14b8a6]/25"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <HeadingTag className="text-2xl sm:text-3xl md:text-4xl font-semibold uppercase tracking-[0.06em] leading-tight text-[#14b8a6]">
            <span className="block">Explore</span>
            <span className="block text-white">Healthcare Pharmaceuticals</span>
            <span className="block">Products</span>
          </HeadingTag>

          {/* Rounded Pill Search Input */}
          <div className="mt-7 max-w-md mx-auto relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by Trade name / Generic name / Therapeutic class"
              className="w-full h-11 sm:h-12 pl-5 pr-12 rounded-full bg-white/5 border border-white/40 focus:border-[#14b8a6] focus:outline-none focus:ring-2 focus:ring-[#14b8a6]/30 text-xs sm:text-sm text-white placeholder:text-white/60 transition-all backdrop-blur-xs"
            />
            <Search className="w-5 h-5 text-white/85 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Filter Dropdown Pills */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <div className="relative">
              <select
                aria-label="Filter by Therapeutic class"
                value={selectedTherapeutic}
                onChange={(e) => {
                  setSelectedTherapeutic(e.target.value);
                  setCurrentPage(1);
                }}
                className="appearance-none h-9 pl-4 pr-9 rounded-full bg-white/5 hover:bg-white/10 border border-[#14b8a6]/45 text-xs font-medium text-white focus:outline-none focus:border-[#14b8a6] cursor-pointer transition-colors"
              >
                {THERAPEUTIC_CLASSES.map((item) => (
                  <option
                    key={item}
                    value={item}
                    className="bg-[#071a2b] text-white"
                  >
                    {item === "All" ? "Therapeutical" : item}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#14b8a6] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <div className="relative">
              <select
                aria-label="Filter by Dosage form"
                value={selectedDosage}
                onChange={(e) => {
                  setSelectedDosage(e.target.value);
                  setCurrentPage(1);
                }}
                className="appearance-none h-9 pl-4 pr-9 rounded-full bg-white/5 hover:bg-white/10 border border-[#14b8a6]/45 text-xs font-medium text-white focus:outline-none focus:border-[#14b8a6] cursor-pointer transition-colors"
              >
                {DOSAGE_FORMS.map((item) => (
                  <option
                    key={item}
                    value={item}
                    className="bg-[#071a2b] text-white"
                  >
                    {item === "All" ? "Dosage" : item}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#14b8a6] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          <p className="mt-3 text-[11px] sm:text-xs text-white/70">
            Use medicine only as prescribed by a registered doctor
          </p>
        </div>

        {/* Circular Product Cards Grid (6 per page, clean 3x2 grid) */}
        {paginatedProducts.length > 0 ? (
          <>
            <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {paginatedProducts.map((product) => (
                <div
                  key={product.id}
                  className="group flex flex-col items-center text-center"
                >
                  {/* Glowing Circular Frame */}
                  <div className="relative w-40 h-40 sm:w-44 sm:h-44 rounded-full p-1 bg-gradient-to-br from-[#14b8a6] via-[#0284c7] to-[#14b8a6] shadow-[0_0_28px_rgba(20,184,166,0.22)] transition-all duration-300 group-hover:shadow-[0_0_40px_rgba(2,132,199,0.45)] group-hover:-translate-y-1">
                    <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-b from-[#e0f2fe] via-[#ccfbf1] to-[#e0f2fe] flex flex-col items-center justify-end pb-4 px-3 relative">
                      <div className="absolute inset-x-0 bottom-0 h-8 bg-white/60 rounded-t-[50%]" />
                      <div className="relative z-10 w-full h-full">
                        <ProductArtwork product={product} />
                      </div>
                    </div>
                  </div>

                  {/* Product Title & Generic Composition */}
                  <h3 className="mt-5 text-sm sm:text-base font-bold text-white tracking-wide">
                    {product.name}
                  </h3>
                  <p className="mt-1.5 text-[11px] sm:text-xs text-white/75 leading-relaxed min-h-[38px] max-w-[260px]">
                    {product.generic}
                  </p>

                  {/* Know More Pill Button */}
                  <button
                    type="button"
                    onClick={() => setActiveProduct(product)}
                    className="mt-4 inline-flex items-center justify-center px-6 py-2 rounded-full bg-[#0284c7] hover:bg-[#0d9488] text-white text-xs font-semibold shadow-md transition-all duration-200 active:scale-95 cursor-pointer"
                  >
                    Know more
                  </button>
                </div>
              ))}
            </div>

            <Pagination
              currentPage={currentPage}
              totalItems={filteredProducts.length}
              itemsPerPage={itemsPerPage}
              onPageChange={(page) => setCurrentPage(page)}
              variant="dark"
              label="products"
            />
          </>
        ) : (
          <div className="mt-14 text-center py-12 px-4 rounded-2xl bg-white/5 border border-white/10 max-w-md mx-auto">
            <Pill className="w-8 h-8 text-[#14b8a6] mx-auto mb-3 opacity-80" />
            <p className="text-sm font-semibold text-white">
              No matching products found
            </p>
            <p className="text-xs text-white/70 mt-1">
              Try a different trade name, generic formula, or filter option.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedTherapeutic("All");
                setSelectedDosage("All");
                setCurrentPage(1);
              }}
              className="mt-4 px-5 py-1.5 rounded-full border border-[#14b8a6]/60 text-xs font-semibold text-[#14b8a6] hover:bg-[#14b8a6] hover:text-[#071a2b] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Optional View All CTA on Homepage */}
        {showViewAll && (
          <div className="mt-10 text-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#14b8a6]/60 bg-white/5 hover:bg-[#14b8a6] text-[#14b8a6] hover:text-[#071a2b] text-xs font-bold uppercase tracking-widest transition-all duration-200"
            >
              <span>Explore Full Product Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>

      {/* Product Details Modal */}
      {activeProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProduct.name} details`}
        >
          <div className="relative w-full max-w-lg rounded-3xl bg-gradient-to-b from-[#0e2647] to-[#081529] border border-cyan-300/30 p-6 sm:p-8 text-white shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveProduct(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
              <div className="w-28 h-28 flex-shrink-0 rounded-full p-1 bg-gradient-to-br from-cyan-300 via-blue-500 to-indigo-400 shadow-lg">
                <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-b from-[#bae6fd] to-[#7dd3fc] flex items-end justify-center pb-2 group">
                  <ProductArtwork product={activeProduct} />
                </div>
              </div>

              <div className="text-center sm:text-left flex-1">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-cyan-400/15 text-cyan-300 border border-cyan-300/30">
                  {activeProduct.therapeutic} • {activeProduct.dosage}
                </span>
                <h3 className="mt-2 text-2xl font-bold text-white">
                  {activeProduct.name}
                </h3>
                <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                  {activeProduct.generic}
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                <span className="text-[10px] uppercase tracking-wider text-cyan-300 font-bold flex items-center gap-1">
                  <FlaskConical className="w-3 h-3" /> Strength
                </span>
                <p className="mt-1 text-slate-100 font-medium">
                  {activeProduct.strength}
                </p>
              </div>
              <div className="rounded-xl bg-white/5 border border-white/10 p-3">
                <span className="text-[10px] uppercase tracking-wider text-cyan-300 font-bold flex items-center gap-1">
                  <Pill className="w-3 h-3" /> Pack Size
                </span>
                <p className="mt-1 text-slate-100 font-medium">
                  {activeProduct.packSize}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-3 text-xs text-slate-200 leading-relaxed">
              <div>
                <h4 className="font-bold text-white mb-1">Indications</h4>
                <p className="text-slate-300">{activeProduct.indications}</p>
              </div>
              <div className="rounded-xl bg-amber-500/10 border border-amber-400/30 p-3 flex items-start gap-2.5 text-amber-100">
                <ShieldAlert className="w-4 h-4 text-amber-300 flex-shrink-0 mt-0.5" />
                <p className="text-[11px] leading-relaxed">
                  {activeProduct.precautions}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <Link
                href="/doctors"
                onClick={() => setActiveProduct(null)}
                className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-xs font-bold text-white transition-all"
              >
                <Stethoscope className="w-3.5 h-3.5" />
                <span>Consult a Doctor</span>
              </Link>
              <Link
                href="/ai-assistant"
                onClick={() => setActiveProduct(null)}
                className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-cyan-300/50 bg-white/5 hover:bg-white/10 text-xs font-bold text-cyan-200 transition-all"
              >
                <Bot className="w-3.5 h-3.5" />
                <span>Ask AI Assistant</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
