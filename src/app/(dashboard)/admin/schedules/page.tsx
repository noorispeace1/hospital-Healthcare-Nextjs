"use client";

import {
  Calendar,
  CheckCircle2,
  Clock,
  FileEdit,
  Search,
  Users,
  Video,
} from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import HealthcareLoader from "@/components/ui/HealthcareLoader";
import { useAllSchedules } from "@/hooks";

export default function AdminSchedulesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "ALL" | "PUBLISHED" | "DRAFT"
  >("ALL");

  const { data: schedulesRes, isLoading } = useAllSchedules({ limit: 100 });
  const schedules = schedulesRes?.data || [];

  // A-to-Z Slot Metrics across all doctors
  const totalSchedules = schedules.length;
  const publishedCount = schedules.filter(
    (s) => s.status === "PUBLISHED",
  ).length;
  const draftCount = schedules.filter((s) => s.status === "DRAFT").length;
  const totalCapacitySlots = schedules.reduce(
    (sum, s) => sum + (s.totalSlots || 0),
    0,
  );
  const totalRemainingSlots = schedules.reduce(
    (sum, s) => sum + (s.availableSlots || 0),
    0,
  );
  const totalPatientsJoined = schedules.reduce(
    (sum, s) => sum + Math.max(0, (s.totalSlots || 0) - (s.availableSlots || 0)),
    0,
  );

  const filtered = schedules.filter((s) => {
    const matchesStatus = statusFilter === "ALL" || s.status === statusFilter;
    const term = searchTerm.toLowerCase().trim();
    const matchesSearch =
      !term ||
      s.doctor?.name?.toLowerCase().includes(term) ||
      s.doctor?.specialization?.toLowerCase().includes(term) ||
      s.status?.toLowerCase().includes(term);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Doctor Slots &amp; Schedule Control Center
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Monitor every slot added by doctors, published vs draft status,
          remaining capacity, and exact patient bookings A-to-Z.
        </p>
      </div>

      {/* A-to-Z Slot Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-zinc-500">
            <span>Total Schedules</span>
            <Calendar className="w-4 h-4 text-blue-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            {totalSchedules}
          </div>
          <p className="text-[11px] text-zinc-500 mt-0.5">
            All doctor schedule blocks
          </p>
        </div>

        <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-zinc-500">
            <span>Published / Draft</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-emerald-600">
            {publishedCount}{" "}
            <span className="text-sm font-semibold text-zinc-400">
              / {draftCount}
            </span>
          </div>
          <p className="text-[11px] text-zinc-500 mt-0.5">
            Live vs Draft schedules
          </p>
        </div>

        <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-zinc-500">
            <span>Total Slots Added</span>
            <Clock className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            {totalCapacitySlots}
          </div>
          <p className="text-[11px] text-zinc-500 mt-0.5">
            Combined patient capacity
          </p>
        </div>

        <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-zinc-500">
            <span>Patients Joined</span>
            <Users className="w-4 h-4 text-[#E2136E]" />
          </div>
          <div className="mt-2 text-2xl font-bold text-[#E2136E]">
            {totalPatientsJoined}
          </div>
          <p className="text-[11px] text-zinc-500 mt-0.5">
            Confirmed paid bookings
          </p>
        </div>

        <div className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-zinc-500">
            <span>Remaining Slots</span>
            <FileEdit className="w-4 h-4 text-amber-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            {totalRemainingSlots}
          </div>
          <p className="text-[11px] text-zinc-500 mt-0.5">
            Still open for booking
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative max-w-md w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <Input
            placeholder="Search by doctor name or specialization..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 text-xs h-9"
          />
        </div>
        <div className="flex items-center gap-1.5">
          {(["ALL", "PUBLISHED", "DRAFT"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                statusFilter === tab
                  ? "bg-blue-600 text-white"
                  : "bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden bg-white dark:bg-zinc-900 shadow-xs">
        <div className="overflow-x-auto">
          {isLoading ? (
            <HealthcareLoader compact label="Loading doctor schedules..." />
          ) : filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-zinc-500">
              No schedules match this filter.
            </div>
          ) : (
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 text-xs uppercase tracking-wider border-b border-zinc-200 dark:border-zinc-800">
                <tr>
                  <th className="py-3 px-4">Doctor</th>
                  <th className="py-3 px-4">Schedule Window</th>
                  <th className="py-3 px-4">Patients Joined / Capacity</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Meeting Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {filtered.map((s) => {
                  const joined = Math.max(
                    0,
                    (s.totalSlots || 0) - (s.availableSlots || 0),
                  );
                  const pct =
                    s.totalSlots > 0
                      ? Math.round((joined / s.totalSlots) * 100)
                      : 0;
                  return (
                    <tr
                      key={s.id}
                      className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/40"
                    >
                      <td className="py-3.5 px-4 font-medium text-zinc-900 dark:text-zinc-100">
                        <div>{s.doctor?.name || "Doctor"}</div>
                        <div className="text-xs text-blue-600 dark:text-blue-400">
                          {s.doctor?.specialization || "Specialist"}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-zinc-600 dark:text-zinc-400">
                        <div className="font-semibold text-zinc-900 dark:text-zinc-100">
                          {new Date(s.startDateTime).toLocaleDateString()}
                        </div>
                        <div>
                          {new Date(s.startDateTime).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}{" "}
                          –{" "}
                          {new Date(s.endDateTime).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="flex items-center justify-between text-xs font-semibold mb-1">
                          <span className="text-[#E2136E]">
                            {joined} Joined
                          </span>
                          <span className="text-zinc-500">
                            {s.availableSlots} Left / {s.totalSlots} Total
                          </span>
                        </div>
                        <div className="w-40 h-1.5 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-blue-600 to-[#E2136E]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2 py-0.5 text-xs font-bold rounded-full ${
                            s.status === "PUBLISHED"
                              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                              : "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-300"
                          }`}
                        >
                          {s.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-xs">
                        {s.meetingLink ? (
                          <a
                            href={s.meetingLink}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-blue-600 hover:underline"
                          >
                            <Video className="w-3.5 h-3.5" />
                            <span>Open Room</span>
                          </a>
                        ) : (
                          <span className="text-zinc-400">None</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
