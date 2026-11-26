"use client";

import {
  useDoctorAnalytics,
  useDoctorAppointments,
  useMySchedules,
} from "@/hooks";
import {
  Calendar,
  Clock,
  CreditCard,
  CheckCircle,
  Video,
  PlusCircle,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function DoctorDashboardPage() {
  const { data: analyticsRes, isLoading: isAnalyticsLoading } = useDoctorAnalytics();
  const { data: appointmentsRes, isLoading: isAppointmentsLoading } = useDoctorAppointments();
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
    (a) => a.status === "CONFIRMED" || a.status === "ONGOING"
  );

  return (
    <div className="p-6 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Doctor Portal
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Manage your consultation schedule, patients, and clinical earnings.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/doctor/schedules">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2">
              <PlusCircle className="w-4 h-4" />
              <span>Create Schedule Slot</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Earnings */}
        <div className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Total Earnings
            </span>
            <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600">
              <CreditCard className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            {isAnalyticsLoading
              ? "..."
              : `${(stats?.totalDoctorEarnings ?? 0).toLocaleString()} BDT`}
          </div>
          <p className="text-xs text-zinc-500">
            Net consultation payouts
          </p>
        </div>

        {/* Total Appointments */}
        <div className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Total Consultations
            </span>
            <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-600">
              <Calendar className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            {isAnalyticsLoading ? "..." : (stats?.totalAppointments ?? 0)}
          </div>
          <div className="text-xs text-zinc-500 flex items-center justify-between">
            <span>Completed: <strong>{stats?.completedAppointments ?? 0}</strong></span>
            <span>Cancelled: <strong>{stats?.cancelledAppointments ?? 0}</strong></span>
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Upcoming / Ongoing
            </span>
            <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-600">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            {isAnalyticsLoading
              ? "..."
              : (stats?.upcomingAppointments ?? 0) + (stats?.ongoingAppointments ?? 0)}
          </div>
          <p className="text-xs text-zinc-500">Awaiting consultation today</p>
        </div>

        {/* Schedules */}
        <div className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Active Schedules
            </span>
            <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600">
              <CheckCircle className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            {isAnalyticsLoading ? "..." : (stats?.publishedSchedules ?? 0)}
          </div>
          <p className="text-xs text-zinc-500">
            Patients Joined:{" "}
            <strong className="text-[#E2136E]">{totalPatientsJoined}</strong> /{" "}
            <strong>{totalSlotCapacity}</strong> slots
          </p>
        </div>
      </div>

      {/* Upcoming Consultations Table */}
      <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900 overflow-hidden shadow-xs">
        <div className="p-5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span>Upcoming Patient Appointments</span>
            </h2>
            <p className="text-xs text-zinc-500">
              Patients scheduled for virtual consultations.
            </p>
          </div>
          <Link
            href="/doctor/appointments"
            className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
          >
            <span>View All Appointments</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          {isAppointmentsLoading ? (
            <div className="p-8 text-center text-sm text-zinc-500">Loading appointments...</div>
          ) : upcoming.length === 0 ? (
            <div className="p-8 text-center text-sm text-zinc-500">
              No upcoming appointments. Create or publish schedules to allow patients to book slots.
            </div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 text-xs uppercase tracking-wider border-b border-zinc-200 dark:border-zinc-800">
                <tr>
                  <th className="py-3 px-4">Patient Name</th>
                  <th className="py-3 px-4">Schedule Time</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Payment</th>
                  <th className="py-3 px-4 text-right">Telehealth</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {upcoming.slice(0, 5).map((app) => (
                  <tr key={app.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/40">
                    <td className="py-3.5 px-4 font-medium text-zinc-900 dark:text-zinc-100">
                      <div>{app.patient?.name || "Patient"}</div>
                      <div className="text-xs text-zinc-400">{app.patient?.email}</div>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-zinc-600 dark:text-zinc-400">
                      {app.schedule?.startDateTime ? (
                        <>
                          <div>{new Date(app.schedule.startDateTime).toLocaleDateString()}</div>
                          <div className="text-[11px] text-zinc-400">
                            {new Date(app.schedule.startDateTime).toLocaleTimeString([], {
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
                      <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                        {app.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                        {app.paymentStatus}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      {app.schedule?.meetingLink ? (
                        <a
                          href={app.schedule.meetingLink}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs"
                        >
                          <Video className="w-3.5 h-3.5" />
                          <span>Join Call</span>
                        </a>
                      ) : (
                        <span className="text-xs text-zinc-400">No meeting link</span>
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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          href="/doctor/schedules"
          className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-blue-500 transition-all group"
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 transition-colors">
              Manage Schedules
            </h3>
            <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:translate-x-1 transition-transform" />
          </div>
          <p className="text-xs text-zinc-500">
            Define daily consultation hours, slot capacities, and publish availability.
          </p>
        </Link>

        <Link
          href="/doctor/appointments"
          className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-blue-500 transition-all group"
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 transition-colors">
              Consultation List
            </h3>
            <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:translate-x-1 transition-transform" />
          </div>
          <p className="text-xs text-zinc-500">
            Update appointment fulfillment, mark completed, and connect to video rooms.
          </p>
        </Link>

        <Link
          href="/doctor/profile"
          className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-blue-500 transition-all group"
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 transition-colors">
              Clinical Profile
            </h3>
            <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:translate-x-1 transition-transform" />
          </div>
          <p className="text-xs text-zinc-500">
            Update consultation fee, bio, contact number, and professional credentials.
          </p>
        </Link>
      </div>
    </div>
  );
}
