"use client";

import { CalendarCheck, Search, Sparkles } from "lucide-react";
import { useState } from "react";
import PublishedSlotCards from "@/components/modules/slots/PublishedSlotCards";
import { Input } from "@/components/ui/input";
import { useAvailableTodayDoctors } from "@/hooks";

export default function PatientSlotsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const { data: availableRes, isLoading } = useAvailableTodayDoctors();
  const doctors = availableRes?.data || [];

  const filtered = doctors.filter((doc) => {
    const q = searchTerm.toLowerCase().trim();
    if (!q) return true;
    return (
      doc.name.toLowerCase().includes(q) ||
      doc.specialization.toLowerCase().includes(q) ||
      doc.qualifications.toLowerCase().includes(q)
    );
  });

  return (
    <div className="w-full min-h-screen bg-slate-50/70 dark:bg-zinc-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Hero Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
              <Sparkles className="w-3.5 h-3.5" />
              Live Published Consultation Slots
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-white flex items-center gap-2.5">
              <CalendarCheck className="w-7 h-7 text-blue-600" />
              <span>Available Doctor Schedule Slots</span>
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-2xl">
              Every slot published by our verified doctors appears here live.
              Select your preferred time card and pay instantly with bKash to
              confirm your serial &amp; video consultation link.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
            <Input
              placeholder="Search doctor or specialty..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 text-xs h-10 bg-white dark:bg-zinc-900"
            />
          </div>
        </div>

        {/* Published Slot Cards Grid */}
        <PublishedSlotCards doctors={filtered} isLoading={isLoading} />
      </div>
    </div>
  );
}
