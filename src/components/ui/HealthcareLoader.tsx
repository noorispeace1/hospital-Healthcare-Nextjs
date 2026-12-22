"use client";

export default function HealthcareLoader({
  label = "Loading synchronized medical data...",
  sublabel = "Sync Healthcare",
  fullScreen = false,
}: {
  label?: string;
  sublabel?: string;
  fullScreen?: boolean;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex w-full flex-col items-center justify-center bg-[#071a2b] px-6 text-white ${
        fullScreen ? "fixed inset-0 z-[100] min-h-screen" : "min-h-[65vh] py-16"
      }`}
    >
      {/* Orbital Medical Cross Spinner */}
      <div className="relative flex h-24 w-24 items-center justify-center">
        {/* Soft Ambient Glow */}
        <div className="absolute inset-0 rounded-full bg-[#14b8a6]/15 blur-xl" />

        {/* Outer Rotating Blue/Teal Ring */}
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-white/10 border-t-[#14b8a6] border-r-[#0284c7]" />

        {/* Inner Counter-Rotating Ring */}
        <div
          className="absolute inset-2.5 animate-spin rounded-full border-2 border-white/5 border-b-[#0284c7] border-l-[#14b8a6]/70"
          style={{ animationDirection: "reverse", animationDuration: "1.6s" }}
        />

        {/* Pulsing Medical Cross Icon */}
        <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-[#14b8a6]/35 bg-[#0d263e] shadow-lg shadow-[#14b8a6]/20">
          <svg
            aria-hidden="true"
            className="h-6 w-6 animate-pulse text-[#14b8a6]"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M9.5 3h5a1 1 0 0 1 1 1v4.5H20a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-4.5V20a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1v-4.5H4a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1h4.5V4a1 1 0 0 1 1-1Z" />
          </svg>
        </div>
      </div>

      {/* Animated ECG Heartbeat Pulse Line */}
      <div className="mt-5 h-8 w-48 overflow-hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 240 40"
          className="h-full w-full"
          fill="none"
        >
          <path
            d="M0 22 H60 L72 22 L82 6 L94 34 L106 14 L116 26 L124 22 H160 L170 22 L178 12 L188 30 L196 22 H240"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M0 22 H60 L72 22 L82 6 L94 34 L106 14 L116 26 L124 22 H160 L170 22 L178 12 L188 30 L196 22 H240"
            stroke="#14b8a6"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="ecg-pulse-path"
          />
        </svg>
      </div>

      {/* Text */}
      <div className="mt-2 space-y-1 text-center">
        <p className="text-sm font-bold tracking-wider text-white uppercase">
          {sublabel}
        </p>
        <p className="text-xs font-medium text-slate-300">{label}</p>
      </div>
    </div>
  );
}
