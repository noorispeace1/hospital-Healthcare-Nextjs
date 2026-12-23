"use client";

import { useDoctorAppointments, useUpdateAppointmentStatus } from "@/hooks";
import { Video, CheckCircle2, Clock, XCircle, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import HealthcareLoader from "@/components/ui/HealthcareLoader";

export default function DoctorAppointmentsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const { data: appointmentsRes, isLoading } = useDoctorAppointments();
  const { mutate: updateStatus, isPending } = useUpdateAppointmentStatus();

  const appointments = appointmentsRes?.data || [];

  const handleStatusChange = (
    appointmentId: string,
    status: "CONFIRMED" | "ONGOING" | "COMPLETED" | "CANCELLED"
  ) => {
    updateStatus(
      { appointmentId, status },
      {
        onSuccess: () => {
          toast.add({
            title: "Status Updated",
            description: `Appointment status set to ${status}`,
            type: "success",
          });
        },
        onError: (err: any) => {
          toast.add({
            title: "Update Failed",
            description: err?.message || "Failed to update appointment status",
            type: "error",
          });
        },
      }
    );
  };

  const filtered = appointments.filter((a) => {
    const term = searchTerm.toLowerCase();
    return (
      a.patient?.name?.toLowerCase().includes(term) ||
      a.patient?.email?.toLowerCase().includes(term) ||
      a.status?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          Patient Appointments
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          View scheduled consultations, launch telehealth meetings, and manage appointment progress.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative max-w-md w-full">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
          <Input
            placeholder="Search by patient name, email, or status..."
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
            <HealthcareLoader compact label="Loading patient appointments..." />
          ) : filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-zinc-500">No appointments found.</div>
          ) : (
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 text-xs uppercase tracking-wider border-b border-zinc-200 dark:border-zinc-800">
                <tr>
                  <th className="py-3 px-4">Patient</th>
                  <th className="py-3 px-4">Schedule Time</th>
                  <th className="py-3 px-4">Payment</th>
                  <th className="py-3 px-4">Current Status</th>
                  <th className="py-3 px-4">Telehealth Link</th>
                  <th className="py-3 px-4 text-right">Manage Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/40">
                    <td className="py-3.5 px-4 font-medium text-zinc-900 dark:text-zinc-100">
                      <div>{item.patient?.name || "Patient"}</div>
                      <div className="text-xs text-zinc-400">{item.patient?.email}</div>
                      {item.patient?.contactNumber && (
                        <div className="text-xs text-zinc-500">{item.patient.contactNumber}</div>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-xs text-zinc-600 dark:text-zinc-400">
                      {item.schedule?.startDateTime ? (
                        <>
                          <div className="font-medium text-zinc-900 dark:text-zinc-100">
                            {new Date(item.schedule.startDateTime).toLocaleDateString()}
                          </div>
                          <div>
                            {new Date(item.schedule.startDateTime).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}{" "}
                            -{" "}
                            {new Date(item.schedule.endDateTime).toLocaleTimeString([], {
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
                      <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                        {item.paymentStatus}
                      </span>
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
                            : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      {item.schedule?.meetingLink ? (
                        <a
                          href={item.schedule.meetingLink}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-blue-600 bg-blue-50 dark:bg-blue-950/40 rounded-lg hover:bg-blue-100"
                        >
                          <Video className="w-3.5 h-3.5" />
                          <span>Launch Call</span>
                        </a>
                      ) : (
                        <span className="text-xs text-zinc-400">None</span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {item.status === "CONFIRMED" && (
                          <Button
                            size="sm"
                            variant="outline"
                            disabled={isPending}
                            onClick={() => handleStatusChange(item.id, "ONGOING")}
                            className="h-7 text-xs bg-amber-50 hover:bg-amber-100 text-amber-700 border-amber-200"
                          >
                            Start
                          </Button>
                        )}
                        {(item.status === "CONFIRMED" || item.status === "ONGOING") && (
                          <Button
                            size="sm"
                            disabled={isPending}
                            onClick={() => handleStatusChange(item.id, "COMPLETED")}
                            className="h-7 text-xs bg-emerald-600 hover:bg-emerald-700 text-white"
                          >
                            Complete
                          </Button>
                        )}
                        {item.status !== "COMPLETED" && item.status !== "CANCELLED" && (
                          <Button
                            size="sm"
                            variant="outline"
                            disabled={isPending}
                            onClick={() => handleStatusChange(item.id, "CANCELLED")}
                            className="h-7 text-xs text-rose-600 hover:bg-rose-50 border-rose-200"
                          >
                            Cancel
                          </Button>
                        )}
                      </div>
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
