"use client";

import {
  CalendarCheck,
  CheckCircle2,
  Clock,
  Home,
  Video,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Button } from "@/components/ui/button";
import { useSingleAppointment } from "@/hooks";

function CheckoutStatusContent() {
  const searchParams = useSearchParams();
  const status = searchParams.get("status");
  const appointmentId = searchParams.get("appointmentId") || undefined;

  const { data: appointmentRes, isLoading } = useSingleAppointment(
    status === "success" ? appointmentId : undefined,
  );
  const appointment: any = appointmentRes?.data;

  const isSuccess = status === "success";

  return (
    <div className="min-h-[75vh] flex items-center justify-center p-6 bg-slate-50/70 dark:bg-zinc-950">
      <div className="max-w-lg w-full p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm text-center space-y-6">
        {isSuccess ? (
          <>
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <div className="space-y-1.5">
              <h1 className="text-2xl font-extrabold text-zinc-900 dark:text-zinc-50">
                bKash Payment Successful!
              </h1>
              <p className="text-sm text-zinc-500">
                Your appointment is confirmed and your PDF invoice has been sent
                to your email.
              </p>
            </div>

            {isLoading ? (
              <div className="text-xs text-zinc-500">
                Loading appointment receipt...
              </div>
            ) : appointment ? (
              <div className="text-left p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-800 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Doctor</span>
                  <strong className="text-zinc-900 dark:text-zinc-100">
                    {appointment.doctor?.name}
                  </strong>
                </div>
                {appointment.serialNumber && (
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Serial Number</span>
                    <strong className="text-blue-600">
                      #{appointment.serialNumber}
                    </strong>
                  </div>
                )}
                {appointment.joiningTime && (
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Joining Time</span>
                    <strong className="text-zinc-900 dark:text-zinc-100 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {new Date(appointment.joiningTime).toLocaleString()}
                    </strong>
                  </div>
                )}
                {appointment.schedule?.meetingLink && (
                  <div className="pt-2 border-t border-zinc-200 dark:border-zinc-700">
                    <a
                      href={appointment.schedule.meetingLink}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-2 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs"
                    >
                      <Video className="w-4 h-4" />
                      <span>Open Consultation Meeting Link</span>
                    </a>
                  </div>
                )}
              </div>
            ) : null}

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link href="/checkout" className="flex-1">
                <Button variant="outline" className="w-full gap-1.5">
                  <CalendarCheck className="w-4 h-4" />
                  <span>View My Bookings</span>
                </Button>
              </Link>
              <Link href="/" className="flex-1">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white gap-1.5">
                  <Home className="w-4 h-4" />
                  <span>Back to Home</span>
                </Button>
              </Link>
            </div>
          </>
        ) : (
          <>
            <div className="w-16 h-16 mx-auto rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-600 flex items-center justify-center">
              <XCircle className="w-9 h-9" />
            </div>
            <div className="space-y-1.5">
              <h1 className="text-2xl font-extrabold text-zinc-900 dark:text-zinc-50">
                {status === "cancel"
                  ? "bKash Payment Cancelled"
                  : "bKash Payment Failed"}
              </h1>
              <p className="text-sm text-zinc-500">
                Your payment was not completed. You can retry paying for your
                booking anytime from the Checkout page.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link href="/checkout" className="flex-1">
                <Button className="w-full bg-[#E2136E] hover:bg-[#c5105f] text-white">
                  Retry bKash Checkout
                </Button>
              </Link>
              <Link href="/" className="flex-1">
                <Button variant="outline" className="w-full">
                  Back to Home
                </Button>
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function CheckoutStatusPage() {
  return (
    <Suspense
      fallback={
        <div className="p-12 text-center text-sm text-zinc-500">
          Checking payment status...
        </div>
      }
    >
      <CheckoutStatusContent />
    </Suspense>
  );
}
