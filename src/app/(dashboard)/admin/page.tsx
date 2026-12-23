"use client";

import {
  ArrowRight,
  CalendarCheck,
  Clock,
  CreditCard,
  Stethoscope,
  Users,
} from "lucide-react";
import Link from "next/link";
import DoctorReviewSheet from "@/components/modules/doctor-approval/doctor-review-sheet";
import HealthcareLoader, { MedicalStatSpinner } from "@/components/ui/HealthcareLoader";
import { Button } from "@/components/ui/button";
import { useAdminAnalytics, useAllDoctors } from "@/hooks";

export default function AdminDashboard() {
  const { data: analyticsRes, isLoading: isAnalyticsLoading } =
    useAdminAnalytics();
  const { data: pendingDoctorsRes, isLoading: isDoctorsLoading } =
    useAllDoctors({
      verificationStatus: "PENDING",
      limit: 5,
    });

  const stats = analyticsRes?.data;
  const pendingDoctors = pendingDoctorsRes?.data || [];

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 sm:space-y-8 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
            Admin &amp; Super Admin Portal
          </h1>
          <p className="mt-1 text-xs text-slate-300 sm:text-sm">
            Real-time platform overview, verification requests, and operational
            performance.
          </p>
        </div>
        <Link href="/admin/approve-doctor" className="w-full sm:w-auto">
          <Button className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#14b8a6]/30 bg-gradient-to-r from-[#0284c7] to-[#0d9488] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#0284c7]/25 hover:from-[#0369a1] hover:to-[#0f766e] sm:w-auto">
            <Clock className="h-4 w-4 shrink-0" />
            <span>
              Pending Reviews ({stats?.totalPendingDoctorApplications ?? 0})
            </span>
          </Button>
        </Link>
      </div>

      {/* Analytics KPI Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3 rounded-2xl border border-white/10 bg-[#0d263e] p-5 shadow-lg shadow-black/20">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Approved Doctors
            </span>
            <div className="rounded-xl bg-[#14b8a6]/15 p-2 text-[#14b8a6]">
              <Stethoscope className="h-5 w-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white">
            {isAnalyticsLoading ? (
              <MedicalStatSpinner />
            ) : (
              (stats?.totalApprovedDoctors ?? 0)
            )}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
            <span>
              Pending:{" "}
              <strong className="text-amber-300">
                {stats?.totalPendingDoctorApplications ?? 0}
              </strong>
            </span>
            <span>
              Total:{" "}
              <strong className="text-white">{stats?.totalDoctors ?? 0}</strong>
            </span>
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-white/10 bg-[#0d263e] p-5 shadow-lg shadow-black/20">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Total Patients
            </span>
            <div className="rounded-xl bg-[#0284c7]/20 p-2 text-sky-400">
              <Users className="h-5 w-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white">
            {isAnalyticsLoading ? (
              <MedicalStatSpinner />
            ) : (
              (stats?.totalPatients ?? 0)
            )}
          </div>
          <p className="text-xs text-slate-400">Registered hospital patients</p>
        </div>

        <div className="space-y-3 rounded-2xl border border-white/10 bg-[#0d263e] p-5 shadow-lg shadow-black/20">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Appointments
            </span>
            <div className="rounded-xl bg-indigo-500/20 p-2 text-indigo-300">
              <CalendarCheck className="h-5 w-5" />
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
                {stats?.totalCompletedAppointments ?? 0}
              </strong>
            </span>
            <span>
              Cancelled:{" "}
              <strong className="text-white">
                {stats?.totalCancelledAppointments ?? 0}
              </strong>
            </span>
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-white/10 bg-[#0d263e] p-5 shadow-lg shadow-black/20">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Total Revenue
            </span>
            <div className="rounded-xl bg-amber-500/15 p-2 text-amber-400">
              <CreditCard className="h-5 w-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white">
            {isAnalyticsLoading ? (
              <MedicalStatSpinner />
            ) : (
              `${(stats?.totalRevenue ?? 0).toLocaleString()} BDT`
            )}
          </div>
          <p className="text-xs text-slate-400">
            Refunded:{" "}
            <strong className="text-white">
              {(stats?.totalRefunded ?? 0).toLocaleString()} BDT
            </strong>
          </p>
        </div>
      </div>

      {/* Pending Doctor Applications Section */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d263e] shadow-lg shadow-black/20">
        <div className="flex flex-col justify-between gap-3 border-b border-white/10 p-4 sm:flex-row sm:items-center sm:p-5">
          <div>
            <h2 className="flex items-center gap-2 text-base font-semibold text-white">
              <Clock className="h-4 w-4 shrink-0 text-amber-400" />
              <span>Pending Doctor Verification Requests</span>
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              Review credential documents, BMDC license and approve or reject
              doctors.
            </p>
          </div>
          <Link
            href="/admin/approve-doctor"
            className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#14b8a6] transition-colors hover:text-[#5eead4]"
          >
            <span>View All Applications</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          {isDoctorsLoading ? (
            <HealthcareLoader compact label="Loading verification requests..." />
          ) : pendingDoctors.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-400">
              No pending applications! All doctor registrations are processed.
            </div>
          ) : (
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="border-b border-white/10 bg-[#091d31] text-xs uppercase tracking-wider text-slate-400">
                <tr>
                  <th className="px-4 py-3">Doctor Name</th>
                  <th className="px-4 py-3">Specialization</th>
                  <th className="px-4 py-3">License / BMDC</th>
                  <th className="px-4 py-3">Experience</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {pendingDoctors.map((doc) => (
                  <tr
                    key={doc.id}
                    className="transition-colors hover:bg-white/5"
                  >
                    <td className="px-4 py-3.5 font-medium text-white">
                      <div>{doc.name}</div>
                      <div className="text-xs text-slate-400">{doc.email}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="rounded-full bg-[#0284c7]/20 px-2.5 py-0.5 text-xs font-semibold text-sky-300">
                        {doc.specialization}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-slate-300">
                      {doc.licenseNumber}
                    </td>
                    <td className="px-4 py-3.5 text-slate-300">
                      {doc.experienceYears} Years
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-400">
                      {doc.contactNumber || "N/A"}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <DoctorReviewSheet doctor={doc} />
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
          href="/admin/doctors"
          className="group rounded-2xl border border-white/10 bg-[#0d263e] p-5 shadow-lg shadow-black/20 transition-all hover:border-[#14b8a6]/60"
        >
          <div className="mb-2 flex items-center justify-between">
            <h3 className="font-semibold text-white transition-colors group-hover:text-[#14b8a6]">
              Manage Doctors
            </h3>
            <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#14b8a6]" />
          </div>
          <p className="text-xs text-slate-400">
            Search, filter, and view full profiles of all registered platform
            doctors.
          </p>
        </Link>

        <Link
          href="/admin/appointments"
          className="group rounded-2xl border border-white/10 bg-[#0d263e] p-5 shadow-lg shadow-black/20 transition-all hover:border-[#14b8a6]/60"
        >
          <div className="mb-2 flex items-center justify-between">
            <h3 className="font-semibold text-white transition-colors group-hover:text-[#14b8a6]">
              Appointments &amp; Bookings
            </h3>
            <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#14b8a6]" />
          </div>
          <p className="text-xs text-slate-400">
            Monitor all consultation bookings, doctor slots, and appointment
            fulfillment status.
          </p>
        </Link>

        <Link
          href="/admin/payments"
          className="group rounded-2xl border border-white/10 bg-[#0d263e] p-5 shadow-lg shadow-black/20 transition-all hover:border-[#14b8a6]/60"
        >
          <div className="mb-2 flex items-center justify-between">
            <h3 className="font-semibold text-white transition-colors group-hover:text-[#14b8a6]">
              Financial Transactions
            </h3>
            <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-[#14b8a6]" />
          </div>
          <p className="text-xs text-slate-400">
            Review consultation fee transactions, bKash payments, and refunds.
          </p>
        </Link>
      </div>
    </div>
  );
}
