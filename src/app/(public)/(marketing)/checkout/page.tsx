"use client";

import {
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  Info,
  Search,
  ShieldCheck,
  Stethoscope,
  Video,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import {
  useAvailableTodayDoctors,
  useBookAppointment,
  useGetMe,
  useMyAppointments,
  usePayAppointment,
  usePublicDoctors,
  useSinglePublicDoctor,
  useTodaysSchedules,
} from "@/hooks";
import type { DoctorItem, ScheduleItem } from "@/types/dashboard.type";

function CheckoutContent() {
  const searchParams = useSearchParams();
  const preselectedDoctorId = searchParams.get("doctorId") || "";
  const preselectedScheduleId = searchParams.get("scheduleId") || "";
  const preselectedSearch = searchParams.get("doctor") || "";

  const { data: meRes } = useGetMe();
  const user = meRes?.data;
  const isPatient = user?.role === "PATIENT";

  const [searchTerm, setSearchTerm] = useState(preselectedSearch);
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorItem | null>(null);
  const [selectedSchedule, setSelectedSchedule] = useState<ScheduleItem | null>(
    null,
  );

  const { data: singleDoctorRes } = useSinglePublicDoctor(
    preselectedDoctorId || undefined,
  );
  const { data: availableTodayRes, isLoading: availableLoading } =
    useAvailableTodayDoctors();
  const { data: doctorsRes, isLoading: doctorsLoading } = usePublicDoctors({
    searchTerm: searchTerm.trim() || undefined,
    limit: 30,
  });

  const singleDoctor = singleDoctorRes?.data;
  const availableTodayDoctors = availableTodayRes?.data || [];
  const availableDoctorIds = new Set(availableTodayDoctors.map((d) => d.id));

  // Merge: preselected doctor first, then doctors with LIVE open slots today, then remaining public doctors
  const mergedMap = new Map<string, DoctorItem>();
  if (singleDoctor) mergedMap.set(singleDoctor.id, singleDoctor);
  for (const d of availableTodayDoctors) {
    if (!mergedMap.has(d.id)) mergedMap.set(d.id, d);
  }
  for (const d of doctorsRes?.data || []) {
    if (!mergedMap.has(d.id)) mergedMap.set(d.id, d);
  }
  const doctors = Array.from(mergedMap.values()).filter((doc) => {
    const q = searchTerm.toLowerCase().trim();
    if (!q) return true;
    return (
      doc.name.toLowerCase().includes(q) ||
      doc.specialization.toLowerCase().includes(q) ||
      doc.qualifications.toLowerCase().includes(q)
    );
  });

  useEffect(() => {
    if (singleDoctor && (!selectedDoctor || preselectedDoctorId === singleDoctor.id)) {
      if (selectedDoctor?.id !== singleDoctor.id) {
        setSelectedDoctor(singleDoctor);
        setSelectedSchedule(null);
      }
      return;
    }
    if (!selectedDoctor && !preselectedDoctorId && doctors.length > 0) {
      setSelectedDoctor(doctors[0]);
    }
  }, [singleDoctor, preselectedDoctorId, doctors, selectedDoctor]);

  const { data: schedulesRes, isLoading: schedulesLoading } =
    useTodaysSchedules(selectedDoctor?.id);
  const schedules = schedulesRes?.data || [];

  useEffect(() => {
    if (!selectedSchedule && schedules.length > 0) {
      if (preselectedScheduleId) {
        const match = schedules.find((s) => s.id === preselectedScheduleId);
        if (match) {
          setSelectedSchedule(match);
          return;
        }
      }
      setSelectedSchedule(schedules[0]);
    }
  }, [schedules, preselectedScheduleId, selectedSchedule]);

  const { data: myAppointmentsRes, isLoading: myAppointmentsLoading } =
    useMyAppointments(isPatient);
  const myAppointments = myAppointmentsRes?.data || [];

  const { mutate: bookNow, isPending: isBooking } = useBookAppointment();
  const { mutate: retryPay, isPending: isRetryingPay } = usePayAppointment();

  const handleSelectDoctor = (doc: DoctorItem) => {
    setSelectedDoctor(doc);
    setSelectedSchedule(null);
  };

  const handleBkashCheckout = () => {
    if (!isPatient) {
      toast.add({
        title: "Patient Account Required",
        description:
          "Only patient accounts can book appointments. Please sign in with a patient account.",
        type: "error",
      });
      return;
    }

    if (!selectedSchedule) {
      toast.add({
        title: "Select a Booking Slot",
        description: "Please choose an available consultation time slot first.",
        type: "error",
      });
      return;
    }

    bookNow(
      { scheduleId: selectedSchedule.id },
      {
        onSuccess: (res) => {
          const paymentUrl = res?.data?.paymentUrl;
          if (!paymentUrl) {
            toast.add({
              title: "bKash Error",
              description: "Could not obtain bKash payment URL. Try again.",
              type: "error",
            });
            return;
          }
          toast.add({
            title: "Redirecting to bKash",
            description: "Opening secure bKash tokenized checkout...",
            type: "success",
          });
          window.location.href = paymentUrl;
        },
        onError: (err: any) => {
          toast.add({
            title: "Booking Failed",
            description:
              err?.data?.message ||
              err?.message ||
              "Could not initiate bKash payment.",
            type: "error",
          });
        },
      },
    );
  };

  const handlePayPending = (appointmentId: string) => {
    retryPay(
      { appointmentId },
      {
        onSuccess: (res) => {
          const paymentUrl = res?.data?.paymentUrl;
          if (paymentUrl) {
            window.location.href = paymentUrl;
          }
        },
        onError: (err: any) => {
          toast.add({
            title: "Payment Initiation Failed",
            description:
              err?.data?.message ||
              err?.message ||
              "Unable to initiate bKash payment.",
            type: "error",
          });
        },
      },
    );
  };

  const consultationFee = Number(selectedDoctor?.consultationFee || 0);

  return (
    <div className="w-full min-h-screen bg-slate-50/70 dark:bg-zinc-950 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#E2136E]/10 text-[#E2136E] border border-[#E2136E]/20">
              <CreditCard className="w-3.5 h-3.5" />
              bKash Instant Checkout
            </span>
            <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
              Appointment Checkout &amp; Slot Booking
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Select a verified doctor, pick an available slot for today, and
              confirm instantly with bKash.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Left 2 Columns: Doctor & Slot Picker */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step 1: Select Doctor */}
            <div className="p-5 sm:p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
                    1
                  </span>
                  <span>Choose a Doctor</span>
                </h2>
                <div className="relative w-full sm:w-64">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                  <Input
                    placeholder="Search doctor or specialty..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-9 text-xs h-9"
                  />
                </div>
              </div>

              {doctorsLoading && availableLoading ? (
                <div className="py-8 text-center text-sm text-zinc-500">
                  Loading verified doctors...
                </div>
              ) : doctors.length === 0 ? (
                <div className="py-8 text-center text-sm text-zinc-500">
                  No doctors found matching your search.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-80 overflow-y-auto pr-1">
                  {doctors.map((doc) => {
                    const isSelected = selectedDoctor?.id === doc.id;
                    const isOpenToday = availableDoctorIds.has(doc.id);
                    return (
                      <button
                        type="button"
                        key={doc.id}
                        onClick={() => handleSelectDoctor(doc)}
                        className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                          isSelected
                            ? "border-blue-600 bg-blue-50/70 dark:bg-blue-950/40 ring-2 ring-blue-600/20"
                            : "border-zinc-200 dark:border-zinc-800 hover:border-blue-400 bg-white dark:bg-zinc-900"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-sm text-zinc-900 dark:text-zinc-100 truncate">
                                {doc.name}
                              </span>
                              {isOpenToday && (
                                <span className="px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 shrink-0">
                                  Open Today
                                </span>
                              )}
                            </div>
                            <div className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                              {doc.specialization}
                            </div>
                            <div className="text-[11px] text-zinc-500 truncate mt-0.5">
                              {doc.qualifications} • {doc.experienceYears} yrs
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <span className="text-sm font-extrabold text-zinc-900 dark:text-zinc-100">
                              ৳{doc.consultationFee ?? "N/A"}
                            </span>
                            {isSelected && (
                              <CheckCircle2 className="w-4 h-4 text-blue-600 ml-auto mt-1" />
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Step 2: Select Booking Slot */}
            <div className="p-5 sm:p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
                    2
                  </span>
                  <span>
                    Select Today&apos;s Available Slot
                    {selectedDoctor ? ` — ${selectedDoctor.name}` : ""}
                  </span>
                </h2>
              </div>

              {!selectedDoctor ? (
                <div className="py-6 text-center text-sm text-zinc-500">
                  Please select a doctor above to view open booking slots.
                </div>
              ) : schedulesLoading ? (
                <div className="py-6 text-center text-sm text-zinc-500">
                  Checking today&apos;s published slots...
                </div>
              ) : schedules.length === 0 ? (
                <div className="p-5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 text-xs text-amber-800 dark:text-amber-300 space-y-1">
                  <div className="font-bold flex items-center gap-1.5">
                    <Info className="w-4 h-4" />
                    No published slots available today for {selectedDoctor.name}
                  </div>
                  <p>
                    Try selecting another doctor above, or ask the doctor to add
                    &amp; publish a consultation slot for today from their
                    Doctor Portal (<code>/doctor/schedules</code>).
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {schedules.map((slot) => {
                    const isPicked = selectedSchedule?.id === slot.id;
                    return (
                      <button
                        type="button"
                        key={slot.id}
                        onClick={() => setSelectedSchedule(slot)}
                        className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                          isPicked
                            ? "border-[#E2136E] bg-[#E2136E]/5 ring-2 ring-[#E2136E]/20"
                            : "border-zinc-200 dark:border-zinc-800 hover:border-blue-400"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-900 dark:text-zinc-100">
                            <Clock className="w-3.5 h-3.5 text-blue-600" />
                            {new Date(slot.startDateTime).toLocaleTimeString(
                              [],
                              { hour: "2-digit", minute: "2-digit" },
                            )}{" "}
                            –{" "}
                            {new Date(slot.endDateTime).toLocaleTimeString([], {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                            {slot.availableSlots} / {slot.totalSlots} left
                          </span>
                        </div>
                        <div className="text-[11px] text-zinc-500 flex items-center gap-1.5">
                          <Calendar className="w-3 h-3" />
                          <span>
                            {new Date(slot.startDateTime).toLocaleDateString()}
                          </span>
                          <span>•</span>
                          <Video className="w-3 h-3 text-blue-500" />
                          <span>Video Consultation</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Step 3: Patient's Existing / Pending Bookings */}
            {isPatient && (
              <div className="p-5 sm:p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-xs space-y-4">
                <h2 className="text-base font-bold text-zinc-900 dark:text-zinc-100">
                  My Bookings &amp; Pending Payments
                </h2>
                {myAppointmentsLoading ? (
                  <div className="text-xs text-zinc-500">
                    Loading your bookings...
                  </div>
                ) : myAppointments.length === 0 ? (
                  <div className="text-xs text-zinc-500">
                    You have not booked any appointments yet.
                  </div>
                ) : (
                  <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
                    {myAppointments.map((app: any) => (
                      <div
                        key={app.id}
                        className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div>
                          <div className="font-semibold text-sm text-zinc-900 dark:text-zinc-100">
                            {app.doctor?.name || "Doctor"}{" "}
                            <span className="text-xs font-normal text-blue-600">
                              ({app.doctor?.specialization})
                            </span>
                          </div>
                          <div className="text-xs text-zinc-500">
                            {app.schedule?.startDateTime
                              ? new Date(
                                  app.schedule.startDateTime,
                                ).toLocaleString()
                              : "Scheduled"}
                            {app.serialNumber
                              ? ` • Serial #${app.serialNumber}`
                              : ""}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                              app.status === "CONFIRMED" ||
                              app.status === "COMPLETED"
                                ? "bg-emerald-100 text-emerald-700"
                                : app.status === "PENDING"
                                  ? "bg-amber-100 text-amber-700"
                                  : "bg-zinc-100 text-zinc-600"
                            }`}
                          >
                            {app.status}
                          </span>
                          {app.status === "PENDING" && (
                            <Button
                              size="sm"
                              disabled={isRetryingPay}
                              onClick={() => handlePayPending(app.id)}
                              className="h-7 text-xs bg-[#E2136E] hover:bg-[#c5105f] text-white"
                            >
                              Pay with bKash
                            </Button>
                          )}
                          {app.status === "CONFIRMED" &&
                            app.schedule?.meetingLink && (
                              <a
                                href={app.schedule.meetingLink}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700"
                              >
                                <Video className="w-3 h-3" />
                                Join Call
                              </a>
                            )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Column: Sticky bKash Checkout Summary */}
          <div className="lg:sticky lg:top-24 space-y-4">
            <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm space-y-5">
              <div className="flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-4">
                <div>
                  <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-50">
                    Booking Summary
                  </h3>
                  <p className="text-xs text-zinc-500">
                    Instant bKash Tokenized Checkout
                  </p>
                </div>
                <div className="px-2.5 py-1 rounded-lg bg-[#E2136E] text-white font-black text-xs tracking-wide">
                  bKash
                </div>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Doctor</span>
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100 text-right">
                    {selectedDoctor?.name || "Not selected"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Specialty</span>
                  <span className="font-medium text-blue-600">
                    {selectedDoctor?.specialization || "—"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Selected Slot</span>
                  <span className="font-semibold text-zinc-900 dark:text-zinc-100 text-right">
                    {selectedSchedule
                      ? `${new Date(
                          selectedSchedule.startDateTime,
                        ).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })} – ${new Date(
                          selectedSchedule.endDateTime,
                        ).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}`
                      : "Please pick a slot"}
                  </span>
                </div>

                <div className="border-t border-zinc-100 dark:border-zinc-800 pt-3 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Consultation Fee</span>
                    <span className="font-semibold">
                      ৳ {consultationFee.toLocaleString()} BDT
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Platform Charge</span>
                    <span className="font-semibold text-emerald-600">Free</span>
                  </div>
                  <div className="flex justify-between text-base font-extrabold text-zinc-900 dark:text-white pt-2 border-t border-zinc-100 dark:border-zinc-800">
                    <span>Total Payable</span>
                    <span className="text-[#E2136E]">
                      ৳ {consultationFee.toLocaleString()} BDT
                    </span>
                  </div>
                </div>
              </div>

              <Button
                type="button"
                disabled={isBooking || !selectedSchedule || !consultationFee}
                onClick={handleBkashCheckout}
                className="w-full h-11 rounded-xl bg-[#E2136E] hover:bg-[#c5105f] text-white font-bold text-sm shadow-md shadow-[#E2136E]/25 flex items-center justify-center gap-2 cursor-pointer"
              >
                <CreditCard className="w-4 h-4" />
                <span>
                  {isBooking
                    ? "Connecting to bKash..."
                    : `Pay ৳${consultationFee} with bKash`}
                </span>
              </Button>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-zinc-500">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Secured by bKash Tokenized Checkout &amp; PDF Invoice</span>
              </div>
            </div>

            {/* Sandbox Test Info Card */}
            <div className="p-4 rounded-xl border border-pink-200/70 dark:border-pink-900/50 bg-pink-50/50 dark:bg-pink-950/20 text-xs space-y-1.5">
              <div className="font-bold text-[#E2136E] flex items-center gap-1.5">
                <Stethoscope className="w-3.5 h-3.5" />
                <span>bKash Sandbox Test Credentials</span>
              </div>
              <div className="text-zinc-600 dark:text-zinc-400 space-y-0.5 font-mono text-[11px]">
                <div>Wallet: 01770618575</div>
                <div>OTP: 123456</div>
                <div>PIN: 12121</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="p-12 text-center text-sm text-zinc-500">
          Loading checkout...
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
