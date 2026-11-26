"use client";

import {
  ArrowRight,
  Calendar,
  CalendarCheck,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  ExternalLink,
  Loader2,
  RefreshCw,
  Search,
  Stethoscope,
  Video,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "@/components/ui/toast";
import { useGetMe, useMyAppointments, usePayAppointment } from "@/hooks";
import type { AppointmentItem } from "@/types/dashboard.type";

export default function BookedAppointmentsPage() {
  const { data: userRes, isLoading: isUserLoading } = useGetMe();
  const user = userRes?.data;

  const {
    data: appointmentsRes,
    isLoading: isAppointmentsLoading,
    refetch,
    isRefetching,
  } = useMyAppointments(Boolean(user));

  const { mutate: payNow, isPending: isPaying } = usePayAppointment();
  const [payingId, setPayingId] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<
    "ALL" | "ACTIVE" | "COMPLETED" | "CANCELLED"
  >("ALL");
  const [searchTerm, setSearchTerm] = useState("");
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  const appointments: AppointmentItem[] = appointmentsRes?.data || [];

  const handleCopyLink = (url: string) => {
    if (typeof window !== "undefined") {
      navigator.clipboard?.writeText(url);
      setCopiedLink(url);
      toast.add({
        title: "Link Copied",
        description: "Telehealth meeting link copied to clipboard.",
        type: "success",
      });
      setTimeout(() => setCopiedLink(null), 2500);
    }
  };

  const handlePay = (appointmentId: string) => {
    setPayingId(appointmentId);
    payNow(
      { appointmentId },
      {
        onSuccess: (res) => {
          const paymentUrl = res?.data?.paymentUrl;
          if (paymentUrl) {
            toast.add({
              title: "Redirecting to bKash",
              description: "Opening secure bKash checkout...",
              type: "success",
            });
            window.location.href = paymentUrl;
          } else {
            setPayingId(null);
            toast.add({
              title: "Payment Error",
              description: "Could not retrieve bKash checkout URL.",
              type: "error",
            });
          }
        },
        onError: (err: {
          data?: { message?: string };
          response?: { _data?: { message?: string } };
          message?: string;
        }) => {
          setPayingId(null);
          const msg =
            err?.data?.message ||
            err?.response?._data?.message ||
            err?.message ||
            "Failed to initiate payment.";
          toast.add({
            title: "Payment Failed",
            description: msg,
            type: "error",
          });
        },
      },
    );
  };

  // Filter logic
  const filteredAppointments = appointments.filter((item) => {
    // Status filter
    if (filterStatus === "ACTIVE") {
      if (
        item.status !== "CONFIRMED" &&
        item.status !== "SCHEDULED" &&
        item.status !== "ONGOING"
      ) {
        return false;
      }
    } else if (filterStatus === "COMPLETED") {
      if (item.status !== "COMPLETED") return false;
    } else if (filterStatus === "CANCELLED") {
      if (item.status !== "CANCELLED") return false;
    }

    // Search query
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      const doctorName = item.doctor?.name?.toLowerCase() || "";
      const specialty = item.doctor?.specialization?.toLowerCase() || "";
      const status = item.status?.toLowerCase() || "";
      return (
        doctorName.includes(term) ||
        specialty.includes(term) ||
        status.includes(term)
      );
    }

    return true;
  });

  const activeCount = appointments.filter(
    (a) =>
      a.status === "CONFIRMED" ||
      a.status === "SCHEDULED" ||
      a.status === "ONGOING",
  ).length;
  const completedCount = appointments.filter(
    (a) => a.status === "COMPLETED",
  ).length;

  if (isUserLoading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-3 bg-[#f8fafc] dark:bg-zinc-950">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
        <p className="text-xs text-slate-500">Checking patient account...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4 py-16 bg-[#f8fafc] dark:bg-zinc-950">
        <div className="max-w-md w-full bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl p-8 text-center space-y-5 shadow-xs">
          <div className="w-16 h-16 mx-auto rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 flex items-center justify-center">
            <CalendarCheck className="w-8 h-8" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              Login to View Booked Appointments
            </h1>
            <p className="text-xs text-slate-500 dark:text-zinc-400">
              Please sign in with your patient account to access your booked
              consultations, telehealth video meeting links, and doctor
              schedules.
            </p>
          </div>
          <div className="pt-2 flex flex-col gap-2.5">
            <Link
              href="/login?redirect=/appointments"
              className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2"
            >
              <span>Login to Patient Account</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/doctors"
              className="w-full py-2 px-4 border border-slate-200 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 font-semibold text-xs rounded-xl transition-colors"
            >
              Browse Available Doctors
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#f8fafc] dark:bg-zinc-950 text-slate-900 dark:text-zinc-100 pb-20">
      {/* Top Header Banner */}
      <section className="bg-white dark:bg-zinc-900 border-b border-slate-200/80 dark:border-zinc-800 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                  <CalendarCheck className="w-3.5 h-3.5" />
                  Patient Portal
                </span>
                <span className="text-xs text-slate-500 dark:text-zinc-400">
                  Patient:{" "}
                  <strong className="text-slate-800 dark:text-zinc-200">
                    {user.name || user.email}
                  </strong>
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                My Booked Appointments
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 max-w-2xl">
                Track your confirmed consultations, access instant telehealth
                video meeting rooms, and manage bKash payment receipts.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => refetch()}
                disabled={isRefetching}
                className="px-3 py-2 bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-200 text-xs font-semibold rounded-xl border border-slate-200 dark:border-zinc-700 transition-colors inline-flex items-center gap-1.5 shadow-xs"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${isRefetching ? "animate-spin text-blue-600" : ""}`}
                />
                <span>{isRefetching ? "Updating..." : "Refresh"}</span>
              </button>

              <Link
                href="/doctors"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-xl transition-colors inline-flex items-center gap-1.5 shadow-xs"
              >
                <Stethoscope className="w-3.5 h-3.5" />
                <span>Book Another Doctor</span>
              </Link>
            </div>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6">
            <div className="bg-slate-50 dark:bg-zinc-800/60 border border-slate-200/80 dark:border-zinc-800 rounded-xl p-3.5">
              <span className="text-[11px] font-medium text-slate-500 dark:text-zinc-400 block">
                Total Bookings
              </span>
              <span className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                {appointments.length}
              </span>
            </div>

            <div className="bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-900 rounded-xl p-3.5">
              <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400 block">
                Confirmed / Active
              </span>
              <span className="text-xl sm:text-2xl font-black text-emerald-700 dark:text-emerald-300">
                {activeCount}
              </span>
            </div>

            <div className="bg-blue-50/80 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-900 rounded-xl p-3.5">
              <span className="text-[11px] font-medium text-blue-700 dark:text-blue-400 block">
                Completed Care
              </span>
              <span className="text-xl sm:text-2xl font-black text-blue-700 dark:text-blue-300">
                {completedCount}
              </span>
            </div>

            <div className="bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-900 rounded-xl p-3.5">
              <span className="text-[11px] font-medium text-amber-700 dark:text-amber-400 block">
                Direct bKash Payments
              </span>
              <span className="text-xl sm:text-2xl font-black text-amber-700 dark:text-amber-300">
                {appointments.filter((a) => a.paymentStatus === "PAID").length}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* Filter and Search Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 rounded-xl p-2.5 shadow-xs">
          {/* Status Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto pb-1 sm:pb-0 scrollbar-none text-xs font-semibold">
            <button
              type="button"
              onClick={() => setFilterStatus("ALL")}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                filterStatus === "ALL"
                  ? "bg-blue-600 text-white shadow-xs"
                  : "bg-transparent text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800"
              }`}
            >
              All ({appointments.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterStatus("ACTIVE")}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                filterStatus === "ACTIVE"
                  ? "bg-blue-600 text-white shadow-xs"
                  : "bg-transparent text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800"
              }`}
            >
              Confirmed & Active ({activeCount})
            </button>
            <button
              type="button"
              onClick={() => setFilterStatus("COMPLETED")}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                filterStatus === "COMPLETED"
                  ? "bg-blue-600 text-white shadow-xs"
                  : "bg-transparent text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-zinc-800"
              }`}
            >
              Completed ({completedCount})
            </button>
          </div>

          {/* Search box */}
          <div className="relative w-full sm:w-72">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by doctor or specialty..."
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-600"
            />
          </div>
        </div>

        {/* Appointment Cards List */}
        {isAppointmentsLoading ? (
          <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl p-12 text-center space-y-3">
            <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto" />
            <p className="text-xs text-slate-500">
              Loading your booked appointments...
            </p>
          </div>
        ) : filteredAppointments.length === 0 ? (
          <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl p-12 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-400 flex items-center justify-center">
              <CalendarCheck className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                {searchTerm || filterStatus !== "ALL"
                  ? "No matching appointments found"
                  : "No Booked Appointments Yet"}
              </h2>
              <p className="text-xs text-slate-500 dark:text-zinc-400 max-w-md mx-auto">
                {searchTerm || filterStatus !== "ALL"
                  ? "Try resetting the filters or searching with another keyword."
                  : "You do not have any scheduled doctor appointments. Select a specialist from our verified doctors to book your consultation today."}
              </p>
            </div>
            <div className="pt-2">
              <Link
                href="/doctors"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors"
              >
                <span>Find Doctors & Published Slots</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredAppointments.map((item) => {
              const meetingUrl = item.meetingLink || item.schedule?.meetingLink;
              const isConfirmed = item.status === "CONFIRMED";
              const isOngoing = item.status === "ONGOING";
              const isScheduled = item.status === "SCHEDULED";
              const isCompleted = item.status === "COMPLETED";
              const isCancelled = item.status === "CANCELLED";
              const isPaid = item.paymentStatus === "PAID";

              // Schedule times
              const startDate =
                item.startDateTime || item.schedule?.startDateTime;
              const endDate = item.endDateTime || item.schedule?.endDateTime;

              const formattedDate = startDate
                ? new Date(startDate).toLocaleDateString("en-US", {
                    weekday: "short",
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })
                : "Scheduled Today";

              const formattedTime =
                startDate && endDate
                  ? `${new Date(startDate).toLocaleTimeString("en-US", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })} - ${new Date(endDate).toLocaleTimeString("en-US", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}`
                  : "Time Slot Reserved";

              return (
                <div
                  key={item.id}
                  className="bg-white dark:bg-zinc-900 border border-slate-200/90 dark:border-zinc-800 rounded-2xl p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
                >
                  {/* Top Header: Doctor Info + Badges */}
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-900 flex items-center justify-center text-blue-700 dark:text-blue-300 font-bold text-sm flex-shrink-0">
                          {item.doctor?.name ? item.doctor.name.charAt(0) : "D"}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white truncate">
                            {item.doctor?.name || "Consultant Doctor"}
                          </h3>
                          <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-blue-100/70 text-blue-700 dark:bg-blue-950 dark:text-blue-300 text-[10px] font-bold">
                              {item.doctor?.specialization ||
                                "General Medicine"}
                            </span>
                            {item.doctor?.email && (
                              <span className="text-[11px] text-slate-400 truncate hidden sm:inline">
                                {item.doctor.email}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Status Badges */}
                      <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                        {isConfirmed && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                            Confirmed
                          </span>
                        )}
                        {isOngoing && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-800 animate-pulse">
                            <Video className="w-3 h-3 text-amber-600" />
                            Live Ongoing
                          </span>
                        )}
                        {isScheduled && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                            <Clock className="w-3 h-3 text-blue-600" />
                            Scheduled
                          </span>
                        )}
                        {isCompleted && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-800 dark:bg-zinc-800 dark:text-zinc-300 border border-slate-200 dark:border-zinc-700">
                            <Check className="w-3 h-3" />
                            Completed
                          </span>
                        )}
                        {isCancelled && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
                            <XCircle className="w-3 h-3 text-rose-600" />
                            Cancelled
                          </span>
                        )}

                        {/* Payment badge */}
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.2 rounded-full ${
                            isPaid
                              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400"
                              : "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400"
                          }`}
                        >
                          {isPaid ? "bKash Paid" : "Payment Pending"}
                        </span>
                      </div>
                    </div>

                    {/* Schedule Time & Details Box */}
                    <div className="mt-4 p-3 bg-slate-50 dark:bg-zinc-800/50 border border-slate-100 dark:border-zinc-800 rounded-xl space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-500 dark:text-zinc-400 flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-blue-600" />
                          <span>Date:</span>
                        </span>
                        <strong className="text-slate-900 dark:text-white font-semibold">
                          {formattedDate}
                        </strong>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-slate-500 dark:text-zinc-400 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-blue-600" />
                          <span>Consultation Window:</span>
                        </span>
                        <strong className="text-slate-900 dark:text-white font-semibold">
                          {formattedTime}
                        </strong>
                      </div>

                      {item.doctor?.consultationFee && (
                        <div className="flex items-center justify-between pt-1 border-t border-slate-200/60 dark:border-zinc-700/60">
                          <span className="text-slate-500 dark:text-zinc-400">
                            Consultation Fee:
                          </span>
                          <strong className="text-slate-900 dark:text-white font-bold text-xs">
                            ৳ {item.doctor.consultationFee} BDT
                          </strong>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Telehealth Video Room & Actions */}
                  <div className="pt-2 border-t border-slate-100 dark:border-zinc-800 space-y-2.5">
                    {meetingUrl ? (
                      <div className="p-3 bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/60 rounded-xl space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                            <Video className="w-3.5 h-3.5 text-emerald-600" />
                            Telehealth Video Consultation Room
                          </span>
                          <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-100 dark:bg-emerald-900 px-1.5 py-0.2 rounded">
                            Encrypted
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <a
                            href={meetingUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-lg shadow-xs transition-colors flex items-center justify-center gap-1.5"
                          >
                            <Video className="w-3.5 h-3.5" />
                            <span>Join Video Consultation</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>

                          <button
                            type="button"
                            onClick={() => handleCopyLink(meetingUrl)}
                            className="p-2 bg-white dark:bg-zinc-800 border border-emerald-200 dark:border-emerald-800 rounded-lg text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 transition-colors shadow-xs"
                            title="Copy video link"
                          >
                            {copiedLink === meetingUrl ? (
                              <Check className="w-4 h-4 text-emerald-600" />
                            ) : (
                              <Copy className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="p-2.5 bg-slate-50 dark:bg-zinc-800/40 border border-slate-100 dark:border-zinc-800 rounded-xl text-[11px] text-slate-500 dark:text-zinc-400 flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                        <span>
                          Video call room will unlock automatically before
                          consultation time.
                        </span>
                      </div>
                    )}

                    {/* If unpaid, show bKash Pay button */}
                    {!isPaid && (
                      <div className="pt-1 flex items-center justify-between gap-3">
                        <span className="text-xs text-amber-600 dark:text-amber-400 font-medium">
                          Payment incomplete
                        </span>
                        <button
                          type="button"
                          onClick={() => handlePay(item.id)}
                          disabled={isPaying && payingId === item.id}
                          className="px-3.5 py-1.5 bg-pink-600 hover:bg-pink-700 text-white font-bold text-xs rounded-lg shadow-xs transition-colors inline-flex items-center gap-1.5 disabled:opacity-50"
                        >
                          <CreditCard className="w-3.5 h-3.5" />
                          <span>
                            {isPaying && payingId === item.id
                              ? "Opening bKash..."
                              : "Pay with bKash"}
                          </span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
