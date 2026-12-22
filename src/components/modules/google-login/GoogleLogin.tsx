"use client";

import { ArrowRight, Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "@/components/ui/toast";

export default function GoogleLoginComponent() {
  const searchParams = useSearchParams();
  const redirectParam = searchParams.get("redirect");
  const oauthError = searchParams.get("oauthError");
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    if (oauthError) {
      toast.add({
        title: "Google Sign-In Failed",
        description: oauthError,
        type: "error",
      });
    }
  }, [oauthError]);

  const handleGoogleRedirect = () => {
    if (isRedirecting) return;
    setIsRedirecting(true);

    const apiBase = (
      process.env.NEXT_PUBLIC_API_BASE_URL || "/api/v1"
    ).replace(/\/+$/, "");
    const redirectUrl = new URL(
      `${apiBase}/auth/google/redirect`,
      window.location.origin,
    );

    if (
      redirectParam &&
      redirectParam.startsWith("/") &&
      !redirectParam.startsWith("//") &&
      !redirectParam.startsWith("/patient")
    ) {
      redirectUrl.searchParams.set("redirect", redirectParam);
    }

    window.location.href = redirectUrl.toString();
  };

  return (
    <button
      type="button"
      onClick={handleGoogleRedirect}
      disabled={isRedirecting}
      className="group relative flex h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-xl border border-white/20 bg-[#091d31] px-4 text-sm font-semibold text-white shadow-lg shadow-black/25 transition-all duration-200 hover:border-[#14b8a6]/70 hover:bg-[#0f2c48] hover:shadow-[#14b8a6]/15 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-80"
    >
      {isRedirecting ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin text-[#14b8a6]" />
          <span>Redirecting to Google...</span>
        </>
      ) : (
        <>
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white shadow-xs">
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
          </span>
          <span>Continue with Google</span>
          <ArrowRight className="ml-auto h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#14b8a6]" />
        </>
      )}
    </button>
  );
}
