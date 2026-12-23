"use client";

import {
  ArrowRight,
  Calendar,
  CheckCircle,
  Clock,
  CreditCard,
  PlusCircle,
  Video,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import HealthcareLoader, { MedicalStatSpinner } from "@/components/ui/HealthcareLoader";
import {
  useDoctorAnalytics,
  useDoctorAppointments,
  useMySchedules,
} from "@/hooks";

export default function DoctorDashboardPage() {
  const { data: analyticsRes, isLoading: isAnalyticsLoading } =
    useDoctorAnalytics();
  const { data: appointmentsRes, isLoading: isAppointmentsLoading } =
    useDoctorAppointments();
  const { data: schedulesRes } = useMySchedules();

  const stats = analyticsRes?.data;
  const appointments = appointmentsRes?.data || [];
  const schedules = schedulesRes?.data || [];
  const totalSlotCapacity = schedules.reduce(
    (sum, s) => sum + (s.totalSlots || 0),
    0,
  );
  const totalPatientsJoined = schedules.reduce(
    (sum, s) => sum + Math.max(0, (s.totalSlots || 0) - (s.availableSlots || 0)),
    0,
  );
  const upcoming = appointments.filter(
    (a) => a.status === "CONFIRMED" || a.status === "ONGOING",
  );

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:space-y-8 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            Doctor Portal
          </h1>
          <p className="mt-1 text-xs text-slate-300 sm:text-sm">
            Manage your consultation schedule, patients, and clinical earnings.
          </p>
        </div>
        <Link href="/doctor/schedules" className="w-full sm:w-auto">
          <Button className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#14b8a6]/30 bg-gradient-to-r from-[#0284c7] to-[#0d9488] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#0284c7]/25 hover:from-[#0369a1] hover:to-[#0f766e] sm:w-auto">
            <PlusCircle className="h-4 w-4 shrink-0" />
            <span>Create Schedule Slot</span>
          </Button>
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3 rounded-2xl border border-white/10 bg-[#0d263e] p-5 shadow-lg shadow-black/20">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Total Earnings
            </span>
            <div className="rounded-xl bg-[#14b8a6]/15 p-2 text-[#14b8a6]">
              <CreditCard className="h-5 w-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white">
            {isAnalyticsLoading ? (
              <MedicalStatSpinner />
            ) : (
              `${(stats?.totalDoctorEarnings ?? 0).toLocaleString()} BDT`
            )}
          </div>
          <p className="text-xs text-slate-400">Net consultation payouts</p>
        </div>

        <div className="space-y-3 rounded-2xl border border-white/10 bg-[#0d263e] p-5 shadow-lg shadow-black/20">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Total Consultations
            </span>
            <div className="rounded-xl bg-[#0284c7]/20 p-2 text-sky-400">
              <Calendar className="h-5 w-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white">
            {isAnalyticsLoading ? (
              <MedicalStatSpinner />
            ) : (
              (stats?.totalAppointments ?? 0)
            )}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
            <span>
              Completed:{" "}
              <strong className="text-white">
                {stats?.completedAppointments ?? 0}
              </strong>
            </span>
            <span>
              Cancelled:{" "}
              <strong className="text-white">
                {stats?.cancelledAppointments ?? 0}
              </strong>
            </span>
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-white/10 bg-[#0d263e] p-5 shadow-lg shadow-black/20">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Upcoming / Ongoing
            </span>
            <div className="rounded-xl bg-amber-500/15 p-2 text-amber-400">
              <Clock className="h-5 w-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white">
            {isAnalyticsLoading ? (
              <MedicalStatSpinner />
            ) : (
              (stats?.upcomingAppointments ?? 0) +
              (stats?.ongoingAppointments ?? 0)
            )}
          </div>
          <p className="text-xs text-slate-400">Awaiting consultation today</p>
        </div>

        <div className="space-y-3 rounded-2xl border border-white/10 bg-[#0d263e] p-5 shadow-lg shadow-black/20">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Active Schedules
            </span>
            <div className="rounded-xl bg-indigo-500/20 p-2 text-indigo-300">
              <CheckCircle className="h-5 w-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white">
            {isAnalyticsLoading ? (
              <MedicalStatSpinner />
            ) : (
              (stats?.publishedSchedules ?? 0)
            )}
          </div>
          <p className="text-xs text-slate-400">
            Patients Joined:{" "}
            <strong className="text-[#14b8a6]">{totalPatientsJoined}</strong> /{" "}
            <strong className="text-white">{totalSlotCapacity}</strong> slots
          </p>
        </div>
      </div>

      {/* Upcoming Consultations Table */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d263e] shadow-lg shadow-black/20">
        <div className="flex flex-col justify-between gap-3 border-b border-white/10 p-4 sm:flex-row sm:items-center sm:p-5">
          <div>
            <h2 className="flex items-center gap-2 text-base font-semibold text-white">
              <Calendar className="h-4 w-4 shrink-0 text-[#14b8a6]" />
              <span>Upcoming Patient Appointments</span>
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              Patients scheduled for virtual consultations.
            </p>
          </div>
          <Link
            href="/doctor/appointments"
            className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#14b8a6] transition-colors hover:text-[#5eead4]"
          >
            <span>View All Appointments</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          {isAppointmentsLoading ? (
            <HealthcareLoader compact label="Loading appointments..." />
          ) : upcoming.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-400">
              No upcoming appointments. Create or publish schedules to allow
              patients to book slots.
            </div>
          ) : (
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-white/10 bg-[#091d31] text-xs uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-4 py-3">Patient Name</th>
                  <th className="px-4 py-3">Schedule Time</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Payment</th>
                  <th className="px-4 py-3 text-right">Telehealth</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {upcoming.slice(0, 5).map((app) => (
                  <tr
                    key={app.id}
                    className="transition-colors hover:bg-white/5"
                  >
                    <td className="px-4 py-3.5 font-medium text-white">
                      <div>{app.patient?.name || "Patient"}</div>
                      <div className="text-xs text-slate-400">
                        {app.patient?.email}
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-300">
                      {app.schedule?.startDateTime ? (
                        <>
                          <div>
                            {new Date(
                              app.schedule.startDateTime,
                            ).toLocaleDateString()}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {new Date(
                              app.schedule.startDateTime,
                            ).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </div>
                        </>
                      ) : (
                        "TBD"
                      )}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="rounded-full bg-[#0284c7]/20 px-2.5 py-0.5 text-xs font-bold text-sky-300">
                        {app.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="rounded-full bg-[#14b8a6]/15 px-2.5 py-0.5 text-xs font-semibold text-[#5eead4]">
                        {app.paymentStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      {app.schedule?.meetingLink ? (
                        <a
                          href={app.schedule.meetingLink}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#0284c7] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0369a1]"
                        >
                          <Video className="h-3.5 w-3.5" />
                          <span>Join Call</span>
                        </a>
                      ) : (
                        <span className="text-xs text-slate-400">
                          No meeting link
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Quick Navigation Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <Link
          href="/doctor/schedules"
          className="group rounded-2xl border border-white/10 bg-[#0d263e] p-5 shadow-lg shadow-black/20 transition-all hover:border-[#14b8a6]/60"
        >
          <div className="mb-2 flex items-center justify-between">
            <h3 className="font-semibold text-white transition-colors group-hover:text-[#14b8a6]">
              Manage Schedules
            </h3>
            <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#14b8a6]" />
          </div>
          <p className="text-xs text-slate-400">
            Define daily consultation hours, slot capacities, and publish
            availability.
          </p>
        </Link>

        <Link
          href="/doctor/appointments"
          className="group rounded-2xl border border-white/10 bg-[#0d263e] p-5 shadow-lg shadow-black/20 transition-all hover:border-[#14b8a6]/60"
        >
          <div className="mb-2 flex items-center justify-between">
            <h3 className="font-semibold text-white transition-colors group-hover:text-[#14b8a6]">
              Consultation List
            </h3>
            <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#14b8a6]" />
          </div>
          <p className="text-xs text-slate-400">
            Update appointment fulfillment, mark completed, and connect to video
            rooms.
          </p>
        </Link>

        <Link
          href="/doctor/profile"
          className="group rounded-2xl border border-white/10 bg-[#0d263e] p-5 shadow-lg shadow-black/20 transition-all hover:border-[#14b8a6]/60"
        >
          <div className="mb-2 flex items-center justify-between">
            <h3 className="font-semibold text-white transition-colors group-hover:text-[#14b8a6]">
              Clinical Profile
            </h3>
            <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#14b8a6]" />
          </div>
          <p className="text-xs text-slate-400">
            Update consultation fee, bio, contact number, and professional
            credentials.
          </p>
        </Link>
      </div>
    </div>
  );
}
