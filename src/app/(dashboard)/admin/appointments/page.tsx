"use client";

import { useState } from "react";
import { useAllAppointments } from "@/hooks";
import { Input } from "@/components/ui/input";
import HealthcareLoader from "@/components/ui/HealthcareLoader";
import { Calendar, Search, Clock, User, Stethoscope } from "lucide-react";

export default function AdminAppointmentsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const { data: appointmentsRes, isLoading } = useAllAppointments({ limit: 50 });

  const appointments = appointmentsRes?.data || [];

  const filtered = appointments.filter((app) => {
    const term = searchTerm.toLowerCase();
    return (
      app.patient?.name?.toLowerCase().includes(term) ||
      app.doctor?.name?.toLowerCase().includes(term) ||
      app.status?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Hospital Appointments
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Monitor all scheduled consultations, status fulfillment, and booking history.
        </p>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative max-w-md w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <Input
            placeholder="Search by patient, doctor, or status..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9 text-xs h-9"
          />
        </div>
        <div className="text-xs text-zinc-500 font-semibold">
          Total Bookings: {appointments.length}
        </div>
      </div>

      <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden bg-white dark:bg-zinc-900 shadow-xs">
        <div className="overflow-x-auto">
          {isLoading ? (
            <HealthcareLoader compact label="Loading appointments..." />
          ) : filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-zinc-500">No appointments found.</div>
          ) : (
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 text-xs uppercase tracking-wider border-b border-zinc-200 dark:border-zinc-800">
                <tr>
                  <th className="py-3 px-4">Patient</th>
                  <th className="py-3 px-4">Doctor</th>
                  <th className="py-3 px-4">Schedule Time</th>
                  <th className="py-3 px-4">Appointment Status</th>
                  <th className="py-3 px-4">Payment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/40">
                    <td className="py-3.5 px-4 font-medium text-zinc-900 dark:text-zinc-100">
                      <div>{item.patient?.name || "Patient"}</div>
                      <div className="text-xs text-zinc-400">{item.patient?.email}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-zinc-800 dark:text-zinc-200">
                        {item.doctor?.name || "Doctor"}
                      </div>
                      <span className="text-xs text-blue-600 dark:text-blue-400">
                        {item.doctor?.specialization}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-zinc-600 dark:text-zinc-400">
                      {item.schedule?.startDateTime ? (
                        <>
                          <div>{new Date(item.schedule.startDateTime).toLocaleDateString()}</div>
                          <div className="text-[11px] text-zinc-400">
                            {new Date(item.schedule.startDateTime).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </div>
                        </>
                      ) : (
                        "TBD"
                      )}
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 text-xs font-bold rounded-full ${
                          item.status === "COMPLETED"
                            ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                            : item.status === "CONFIRMED"
                            ? "bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300"
                            : item.status === "ONGOING"
                            ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                            : item.status === "CANCELLED"
                            ? "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                            : "bg-zinc-100 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-300"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`px-2 py-0.5 text-xs font-semibold rounded-full ${
                          item.paymentStatus === "PAID"
                            ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                            : item.paymentStatus === "REFUNDED"
                            ? "bg-purple-50 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300"
                            : "bg-zinc-100 text-zinc-600"
                        }`}
                      >
                        {item.paymentStatus}
                      </span>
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
