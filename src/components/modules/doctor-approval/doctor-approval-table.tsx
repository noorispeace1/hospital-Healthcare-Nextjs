"use client";

import { useState } from "react";
import { useAllDoctors } from "@/hooks";
import DoctorReviewSheet from "./doctor-review-sheet";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function DoctorApprovalTable({
  status,
}: {
  status?: "PENDING" | "APPROVED" | "REJECTED" | "ALL";
}) {
  const [searchTerm, setSearchTerm] = useState("");

  const { data: doctorsRes, isLoading } = useAllDoctors({
    verificationStatus: status === "ALL" ? undefined : status,
    searchTerm: searchTerm.trim() || undefined,
  });

  const doctors = doctorsRes?.data || [];

  return (
    <div className="space-y-4">
      {/* Search Filter */}
      <div className="flex items-center justify-between gap-4">
        <div className="relative max-w-sm w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <Input
            placeholder="Search by name, specialization, or license..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 text-xs h-9"
          />
        </div>
        <div className="text-xs text-zinc-500 font-medium">
          Showing <strong>{doctors.length}</strong> doctor(s)
        </div>
      </div>

      {/* Table */}
      <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden bg-white dark:bg-zinc-900 shadow-xs">
        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="p-8 text-center text-sm text-zinc-500">Loading doctors...</div>
          ) : doctors.length === 0 ? (
            <div className="p-8 text-center text-sm text-zinc-500">
              No doctors found matching this filter.
            </div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 text-xs uppercase tracking-wider border-b border-zinc-200 dark:border-zinc-800">
                <tr>
                  <th className="py-3 px-4">Doctor</th>
                  <th className="py-3 px-4">Specialization</th>
                  <th className="py-3 px-4">BMDC License</th>
                  <th className="py-3 px-4">Experience</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {doctors.map((doctor) => (
                  <tr key={doctor.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/40">
                    <td className="py-3.5 px-4 font-medium text-zinc-900 dark:text-zinc-100">
                      <div>{doctor.name}</div>
                      <div className="text-xs text-zinc-400">{doctor.email}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                        {doctor.specialization}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs">{doctor.licenseNumber}</td>
                    <td className="py-3.5 px-4">{doctor.experienceYears} Years</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 text-xs font-bold rounded-full ${
                          doctor.verificationStatus === "APPROVED"
                            ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                            : doctor.verificationStatus === "REJECTED"
                            ? "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                            : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                        }`}
                      >
                        {doctor.verificationStatus}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <DoctorReviewSheet doctor={doctor} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
