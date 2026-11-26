"use client";

import { useAdminAnalytics, useAllDoctors } from "@/hooks";
import {
  Users,
  Stethoscope,
  CalendarCheck,
  CreditCard,
  UserCheck,
  Clock,
  ArrowRight,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import DoctorReviewSheet from "@/components/modules/doctor-approval/doctor-review-sheet";

export default function AdminDashboard() {
  const { data: analyticsRes, isLoading: isAnalyticsLoading } = useAdminAnalytics();
  const { data: pendingDoctorsRes, isLoading: isDoctorsLoading } = useAllDoctors({
    verificationStatus: "PENDING",
    limit: 5,
  });

  const stats = analyticsRes?.data;
  const pendingDoctors = pendingDoctorsRes?.data || [];

  return (
    <div className="p-6 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Admin & Super Admin Portal
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Real-time platform overview, verification requests, and operational performance.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/admin/approve-doctor">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>Pending Reviews ({stats?.totalPendingDoctorApplications ?? 0})</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* Analytics KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Doctors */}
        <div className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Approved Doctors
            </span>
            <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600">
              <Stethoscope className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            {isAnalyticsLoading ? "..." : (stats?.totalApprovedDoctors ?? 0)}
          </div>
          <div className="text-xs text-zinc-500 flex items-center justify-between">
            <span>Pending: <strong>{stats?.totalPendingDoctorApplications ?? 0}</strong></span>
            <span>Total: <strong>{stats?.totalDoctors ?? 0}</strong></span>
          </div>
        </div>

        {/* Total Patients */}
        <div className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Total Patients
            </span>
            <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-600">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            {isAnalyticsLoading ? "..." : (stats?.totalPatients ?? 0)}
          </div>
          <p className="text-xs text-zinc-500">Registered hospital patients</p>
        </div>

        {/* Total Appointments */}
        <div className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Appointments
            </span>
            <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600">
              <CalendarCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            {isAnalyticsLoading ? "..." : (stats?.totalAppointments ?? 0)}
          </div>
          <div className="text-xs text-zinc-500 flex items-center justify-between">
            <span>Completed: <strong>{stats?.totalCompletedAppointments ?? 0}</strong></span>
            <span>Cancelled: <strong>{stats?.totalCancelledAppointments ?? 0}</strong></span>
          </div>
        </div>

        {/* Platform Revenue */}
        <div className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Total Revenue
            </span>
            <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-600">
              <CreditCard className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            {isAnalyticsLoading ? "..." : `${(stats?.totalRevenue ?? 0).toLocaleString()} BDT`}
          </div>
          <p className="text-xs text-zinc-500">
            Refunded: <strong>{(stats?.totalRefunded ?? 0).toLocaleString()} BDT</strong>
          </p>
        </div>
      </div>

      {/* Pending Doctor Applications Section */}
      <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900 overflow-hidden shadow-xs">
        <div className="p-5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-500" />
              <span>Pending Doctor Verification Requests</span>
            </h2>
            <p className="text-xs text-zinc-500">
              Review credential documents, BMDC license and approve or reject doctors.
            </p>
          </div>
          <Link
            href="/admin/approve-doctor"
            className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1"
          >
            <span>View All Applications</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          {isDoctorsLoading ? (
            <div className="p-8 text-center text-sm text-zinc-500">Loading applications...</div>
          ) : pendingDoctors.length === 0 ? (
            <div className="p-8 text-center text-sm text-zinc-500">
              🎉 No pending applications! All doctor registrations are processed.
            </div>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 text-xs uppercase tracking-wider border-b border-zinc-200 dark:border-zinc-800">
                <tr>
                  <th className="py-3 px-4">Doctor Name</th>
                  <th className="py-3 px-4">Specialization</th>
                  <th className="py-3 px-4">License / BMDC</th>
                  <th className="py-3 px-4">Experience</th>
                  <th className="py-3 px-4">Contact</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                {pendingDoctors.map((doc) => (
                  <tr key={doc.id} className="hover:bg-zinc-50/50 dark:hover:bg-zinc-800/40">
                    <td className="py-3.5 px-4 font-medium text-zinc-900 dark:text-zinc-100">
                      <div>{doc.name}</div>
                      <div className="text-xs text-zinc-400">{doc.email}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                        {doc.specialization}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs">{doc.licenseNumber}</td>
                    <td className="py-3.5 px-4">{doc.experienceYears} Years</td>
                    <td className="py-3.5 px-4 text-xs text-zinc-500">
                      {doc.contactNumber || "N/A"}
                    </td>
                    <td className="py-3.5 px-4 text-right">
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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          href="/admin/doctors"
          className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-blue-500 transition-all group"
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 transition-colors">
              Manage Doctors
            </h3>
            <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:translate-x-1 transition-transform" />
          </div>
          <p className="text-xs text-zinc-500">
            Search, filter, and view full profiles of all registered platform doctors.
          </p>
        </Link>

        <Link
          href="/admin/appointments"
          className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-blue-500 transition-all group"
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 transition-colors">
              Appointments & Bookings
            </h3>
            <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:translate-x-1 transition-transform" />
          </div>
          <p className="text-xs text-zinc-500">
            Monitor all consultation bookings, doctor slots, and appointment fulfillment status.
          </p>
        </Link>

        <Link
          href="/admin/payments"
          className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-blue-500 transition-all group"
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 transition-colors">
              Financial Transactions
            </h3>
            <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:translate-x-1 transition-transform" />
          </div>
          <p className="text-xs text-zinc-500">
            Review consultation fee transactions, bKash payments, and refunds.
          </p>
        </Link>
      </div>
    </div>
  );
}
