"use client";

import {
  ArrowRight,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  Clock,
  CreditCard,
  Loader2,
  ShieldCheck,
  Stethoscope,
  Video,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "@/components/ui/toast";
import { useBookAppointment, useGetMe, useMyAppointments } from "@/hooks";
import type { DoctorItem, ScheduleItem } from "@/types/dashboard.type";

type AvailableDoctor = DoctorItem & { schedules?: ScheduleItem[] };

export default function PublishedSlotCards({
  doctors,
  isLoading,
  emptyMessage = "No doctors have published consultation slots for today yet.",
}: {
  doctors: AvailableDoctor[];
  isLoading?: boolean;
  emptyMessage?: string;
}) {
  const router = useRouter();
  const { data: meRes } = useGetMe();
  const user = meRes?.data;

  const { data: myAppointmentsRes } = useMyAppointments(Boolean(user));
  const myAppointments = myAppointmentsRes?.data || [];
  const confirmedAppointment = myAppointments.find(
    (a) =>
      a.status === "CONFIRMED" ||
      a.status === "SCHEDULED" ||
      a.status === "ONGOING",
  );

  const { mutate: bookNow } = useBookAppointment();
  const [payingScheduleId, setPayingScheduleId] = useState<string | null>(null);

  const handleDirectBkashPay = (scheduleId?: string) => {
    if (!scheduleId) {
      toast.add({
        title: "No Open Slot",
        description: "This doctor has no available slot right now.",
        type: "error",
      });
      return;
    }

    if (!user) {
      toast.add({
        title: "Login Required",
        description: "Please log in as a patient to pay with bKash.",
        type: "error",
      });
      router.push("/login?redirect=/doctors");
      return;
    }

    if (user.role !== "PATIENT") {
      toast.add({
        title: "Patient Account Required",
        description:
          "Only patient accounts can book appointments. Please log in with a patient account.",
        type: "error",
      });
      return;
    }

    setPayingScheduleId(scheduleId);
    bookNow(
      { scheduleId },
      {
        onSuccess: (res) => {
          const paymentUrl = res?.data?.paymentUrl;
          if (!paymentUrl) {
            setPayingScheduleId(null);
            toast.add({
              title: "bKash Error",
              description: "Could not obtain bKash checkout URL.",
              type: "error",
            });
            return;
          }
          toast.add({
            title: "Opening bKash Checkout",
            description: "Redirecting you directly to bKash payment...",
            type: "success",
          });
          window.location.href = paymentUrl;
        },
        onError: (err: {
          data?: { message?: string };
          response?: { _data?: { message?: string } };
          message?: string;
        }) => {
          setPayingScheduleId(null);
          const msg =
            err?.data?.message ||
            err?.response?._data?.message ||
            err?.message ||
            "Could not initiate bKash payment.";
          toast.add({
            title: "Booking Failed",
            description: msg,
            type: "error",
          });
          if (msg.toLowerCase().includes("pending appointment")) {
            router.push("/checkout");
          } else if (
            msg.toLowerCase().includes("confirmed appointment") ||
            msg.toLowerCase().includes("already have a confirmed")
          ) {
            router.push("/appointments");
          }
        },
      },
    );
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-64 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (doctors.length === 0) {
    return (
      <div className="p-10 rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-center space-y-2">
        <Stethoscope className="w-8 h-8 mx-auto text-zinc-400" />
        <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
          {emptyMessage}
        </p>
        <p className="text-xs text-zinc-500">
          As soon as a doctor creates and publishes a slot from their portal, it
          will appear here automatically.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {confirmedAppointment && (
        <div className="p-4 bg-gradient-to-r from-blue-50 via-indigo-50 to-cyan-50 dark:from-blue-950/40 dark:via-indigo-950/40 dark:to-cyan-950/40 border border-blue-200 dark:border-blue-800/80 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center flex-shrink-0 shadow-xs">
              <CalendarCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>You Have An Active Confirmed Appointment!</span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-600 dark:text-zinc-300 mt-0.5">
                Doctor:{" "}
                <strong>
                  {confirmedAppointment.doctor?.name || "Consultant"}
                </strong>{" "}
                ({confirmedAppointment.doctor?.specialization || "Specialist"})
              </p>
            </div>
          </div>
          <Link
            href="/appointments"
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-xs inline-flex items-center justify-center gap-1.5 transition-colors self-start sm:self-auto"
          >
            <span>View Booked Appointment</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {doctors.map((doc) => {
          const schedules = doc.schedules || [];
          const firstSlot = schedules[0];
          const totalOpen = schedules.reduce(
            (sum, s) => sum + (s.availableSlots || 0),
            0,
          );
          const initials = (doc.name || "DR")
            .replace(/^Dr\.?\s*/i, "")
            .split(" ")
            .map((p) => p[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();

          const isDoctorPaying = firstSlot && payingScheduleId === firstSlot.id;

          return (
            <div
              key={doc.id}
              className="group relative rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs hover:shadow-xl hover:shadow-blue-500/5 hover:border-blue-400/60 transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              {/* Top Gradient Accent Bar */}
              <div className="h-1.5 w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-[#E2136E]" />

              <div className="p-5 space-y-4 flex-1">
                {/* Doctor Header */}
                <div className="flex items-start gap-3.5">
                  <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-extrabold text-base flex items-center justify-center shrink-0 shadow-sm">
                    {initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-50 truncate group-hover:text-blue-600 transition-colors">
                        {doc.name}
                      </h3>
                      <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200/70 dark:border-blue-900">
                        {doc.specialization}
                      </span>
                      <span className="text-[11px] text-zinc-500 font-medium">
                        {doc.experienceYears} yrs exp
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-500 truncate mt-1">
                      {doc.qualifications}
                    </p>
                  </div>
                </div>

                {/* Published Time Slots (Direct bKash Pay on click) */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-blue-500" />
                      Published Slots Today
                    </span>
                    <span className="text-emerald-600 dark:text-emerald-400">
                      {totalOpen} Open
                    </span>
                  </div>

                  <div className="space-y-2">
                    {schedules.map((slot) => {
                      const booked = Math.max(
                        0,
                        (slot.totalSlots || 0) - (slot.availableSlots || 0),
                      );
                      const pct =
                        slot.totalSlots > 0
                          ? Math.round((booked / slot.totalSlots) * 100)
                          : 0;
                      const isSlotPaying = payingScheduleId === slot.id;
                      return (
                        <button
                          type="button"
                          key={slot.id}
                          disabled={Boolean(payingScheduleId)}
                          onClick={() => handleDirectBkashPay(slot.id)}
                          className="w-full text-left block p-3 rounded-xl bg-slate-50/90 dark:bg-zinc-800/60 border border-slate-200/80 dark:border-zinc-700/80 hover:border-[#E2136E] hover:bg-pink-50/40 dark:hover:bg-pink-950/20 transition-all cursor-pointer disabled:opacity-60"
                        >
                          <div className="flex items-center justify-between text-xs font-bold text-zinc-900 dark:text-zinc-100">
                            <span className="flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 text-blue-600" />
                              {new Date(slot.startDateTime).toLocaleTimeString(
                                [],
                                { hour: "2-digit", minute: "2-digit" },
                              )}{" "}
                              –{" "}
                              {new Date(slot.endDateTime).toLocaleTimeString(
                                [],
                                {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                },
                              )}
                            </span>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                              {slot.availableSlots}/{slot.totalSlots} left
                            </span>
                          </div>
                          <div className="mt-2 w-full h-1.5 rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-blue-600 to-[#E2136E]"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <div className="mt-1.5 flex items-center justify-between text-[11px] text-zinc-500">
                            <span className="flex items-center gap-1">
                              <Video className="w-3 h-3 text-blue-500" />
                              Video Consultation
                            </span>
                            <span className="font-semibold text-[#E2136E]">
                              {isSlotPaying
                                ? "Connecting bKash..."
                                : "Direct bKash Pay →"}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Card Footer: Fee + Direct bKash Pay Button */}
              <div className="px-5 py-3.5 bg-zinc-50/80 dark:bg-zinc-950/60 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400 block">
                    Consultation Fee
                  </span>
                  <span className="text-lg font-black text-zinc-900 dark:text-white">
                    ৳ {doc.consultationFee ?? "N/A"}
                    <span className="text-[11px] font-medium text-zinc-400 ml-1">
                      BDT
                    </span>
                  </span>
                </div>

                <button
                  type="button"
                  disabled={Boolean(payingScheduleId) || !firstSlot}
                  onClick={() => handleDirectBkashPay(firstSlot?.id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E2136E] hover:bg-[#c5105f] text-white text-xs font-bold shadow-sm shadow-[#E2136E]/25 transition-all active:scale-95 cursor-pointer disabled:opacity-60"
                >
                  {isDoctorPaying ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Connecting...</span>
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-3.5 h-3.5" />
                      <span>Pay with bKash</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
