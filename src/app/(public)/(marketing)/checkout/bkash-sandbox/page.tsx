"use client";

import { Lock, Phone, ShieldCheck } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

function BkashSandboxContent() {
  const searchParams = useSearchParams();
  const paymentID = searchParams.get("paymentID") || "";
  const appointmentId = searchParams.get("appointmentId") || "";
  const amount = searchParams.get("amount") || "0";
  const doctorName = searchParams.get("doctor") || "Sync Healthcare Doctor";

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [wallet, setWallet] = useState("01770618575");
  const [otp, setOtp] = useState("123456");
  const [pin, setPin] = useState("12121");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  const apiBase =
    process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api/v1";

  const triggerCallback = (status: "success" | "cancel" | "failure") => {
    setProcessing(true);
    const url = `${apiBase}/appointment/book-appointment/payment/callback?paymentID=${encodeURIComponent(paymentID)}&status=${status}`;
    window.location.href = url;
  };

  const handleStepSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (step === 1) {
      if (wallet.trim().length < 11) {
        setError("Please enter a valid 11-digit bKash wallet number.");
        return;
      }
      setStep(2);
      return;
    }

    if (step === 2) {
      if (otp.trim().length < 4) {
        setError("Please enter the verification OTP (Sandbox: 123456).");
        return;
      }
      setStep(3);
      return;
    }

    if (step === 3) {
      if (pin.trim().length < 4) {
        setError("Please enter your bKash PIN (Sandbox: 12121).");
        return;
      }
      triggerCallback("success");
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center p-4 bg-zinc-100 dark:bg-zinc-950">
      <div className="w-full max-w-md rounded-2xl overflow-hidden shadow-2xl border border-pink-200 dark:border-pink-900/40 bg-white dark:bg-zinc-900">
        {/* Official-style bKash Pink Header */}
        <div className="bg-[#E2136E] text-white px-6 py-5 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="px-2.5 py-1 rounded-md bg-white text-[#E2136E] font-black text-base tracking-tight">
                bKash
              </div>
              <span className="text-xs font-semibold text-pink-100">
                Tokenized Checkout
              </span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider bg-white/20 px-2 py-0.5 rounded-full">
              Sandbox
            </span>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/20 text-xs">
            <div className="min-w-0 pr-2">
              <div className="font-bold text-sm truncate">
                Sync Healthcare — {doctorName}
              </div>
              <div className="text-pink-100 text-[11px] font-mono truncate">
                Invoice: {appointmentId.slice(0, 14) || paymentID.slice(0, 14)}
              </div>
            </div>
            <div className="text-right shrink-0">
              <div className="text-[10px] text-pink-100 uppercase">Amount</div>
              <div className="text-xl font-black">৳{amount}</div>
            </div>
          </div>
        </div>

        {/* Step Indicator */}
        <div className="px-6 pt-4 flex items-center justify-center gap-2 text-[11px] font-semibold">
          <span
            className={`px-2.5 py-0.5 rounded-full ${step >= 1 ? "bg-[#E2136E] text-white" : "bg-zinc-100 text-zinc-400"}`}
          >
            1. Wallet
          </span>
          <span className="text-zinc-300">→</span>
          <span
            className={`px-2.5 py-0.5 rounded-full ${step >= 2 ? "bg-[#E2136E] text-white" : "bg-zinc-100 text-zinc-400"}`}
          >
            2. OTP
          </span>
          <span className="text-zinc-300">→</span>
          <span
            className={`px-2.5 py-0.5 rounded-full ${step >= 3 ? "bg-[#E2136E] text-white" : "bg-zinc-100 text-zinc-400"}`}
          >
            3. PIN
          </span>
        </div>

        {/* Payment Form */}
        <form onSubmit={handleStepSubmit} className="p-6 space-y-5">
          {step === 1 && (
            <div className="space-y-2 text-center">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block">
                Your bKash Account Number
              </label>
              <input
                type="tel"
                value={wallet}
                onChange={(e) => setWallet(e.target.value)}
                placeholder="e.g. 01770618575"
                className="w-full text-center font-mono text-base font-bold py-2.5 px-4 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#E2136E]"
                required
              />
              <p className="text-[11px] text-zinc-500">
                By clicking Confirm, you agree to the bKash terms &amp;
                conditions.
              </p>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-2 text-center">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block">
                Enter Verification Code (OTP) sent to {wallet}
              </label>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="123456"
                className="w-full text-center font-mono text-lg tracking-widest font-bold py-2.5 px-4 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#E2136E]"
                required
              />
              <p className="text-[11px] text-zinc-500">
                Sandbox OTP: <strong>123456</strong>
              </p>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-2 text-center">
              <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block">
                Enter bKash PIN to Pay ৳{amount}
              </label>
              <input
                type="password"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="•••••"
                className="w-full text-center font-mono text-lg tracking-widest font-bold py-2.5 px-4 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-[#E2136E]"
                required
              />
              <p className="text-[11px] text-zinc-500">
                Sandbox PIN: <strong>12121</strong>
              </p>
            </div>
          )}

          {error && (
            <div className="text-xs text-center font-semibold text-rose-600 bg-rose-50 dark:bg-rose-950/40 p-2 rounded-lg">
              {error}
            </div>
          )}

          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              disabled={processing}
              onClick={() => triggerCallback("cancel")}
              className="py-2.5 px-4 rounded-xl border border-zinc-300 dark:border-zinc-700 text-xs font-bold text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer transition-colors"
            >
              CLOSE
            </button>
            <button
              type="submit"
              disabled={processing}
              className="py-2.5 px-4 rounded-xl bg-[#E2136E] hover:bg-[#c5105f] text-white text-xs font-bold shadow-md shadow-[#E2136E]/25 cursor-pointer transition-all flex items-center justify-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>
                {processing
                  ? "PROCESSING..."
                  : step === 3
                    ? "CONFIRM PAYMENT"
                    : "CONFIRM"}
              </span>
            </button>
          </div>
        </form>

        {/* Footer */}
        <div className="px-6 py-3 bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-[11px] text-zinc-400">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#E2136E]" />
            Secured bKash Gateway
          </span>
          <span className="flex items-center gap-1">
            <Phone className="w-3 h-3" />
            16247
          </span>
        </div>
      </div>
    </div>
  );
}

export default function BkashSandboxPage() {
  return (
    <Suspense
      fallback={
        <div className="p-12 text-center text-sm text-zinc-500">
          Loading bKash checkout...
        </div>
      }
    >
      <BkashSandboxContent />
    </Suspense>
  );
}
