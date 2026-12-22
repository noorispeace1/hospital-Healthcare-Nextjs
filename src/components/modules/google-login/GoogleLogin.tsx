"use client";

import { GoogleLogin } from "@react-oauth/google";
import { useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "@/components/ui/toast";
import { useGoogleOAuth } from "@/hooks";

export default function GoogleLoginComponent() {
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const { mutate: googleLogin, isPending } = useGoogleOAuth();
  const redirectParam = searchParams.get("redirect");
  const containerRef = useRef<HTMLDivElement>(null);
  const [buttonWidth, setButtonWidth] = useState(360);

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        const measured = Math.floor(containerRef.current.clientWidth);
        if (measured > 0) {
          setButtonWidth(Math.min(400, Math.max(220, measured)));
        }
      }
    };
    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const handleGoogleSuccess = (credentialResponse: { credential?: string }) => {
    const idToken = credentialResponse.credential;

    if (!idToken) {
      toast.add({
        title: "Google Sign-In Failed",
        description: "No credential received from Google. Please try again.",
        type: "error",
      });
      return;
    }

    googleLogin(
      { idToken },
      {
        onSuccess: async (res: any) => {
          toast.add({
            title: "Signed in with Google",
            description: "Redirecting to your dashboard...",
            type: "success",
          });
          await queryClient.invalidateQueries({ queryKey: ["user"] });

          const role = res?.data?.user?.role;
          let target = "/";
          if (role === "SUPER_ADMIN" || role === "ADMIN") {
            target = "/admin";
          } else if (role === "DOCTOR") {
            target = "/doctor";
          } else if (
            redirectParam &&
            redirectParam.startsWith("/") &&
            !redirectParam.startsWith("/patient")
          ) {
            target = redirectParam;
          }

          // Full navigation so Next.js proxy.ts immediately sees the fresh auth cookie
          window.location.href = target;
        },
        onError: (err: any) => {
          const msg =
            err?.data?.message ||
            err?.response?._data?.message ||
            err?.message ||
            "Google authentication failed. Please try again.";
          toast.add({
            title: "Google Sign-In Failed",
            description: msg,
            type: "error",
          });
        },
      },
    );
  };

  const handleGoogleError = () => {
    toast.add({
      title: "Google Sign-In Failed",
      description:
        "Google popup could not complete. Check Authorized JavaScript origins & Test Users in Google Cloud Console.",
      type: "error",
    });
  };

  return (
    <div ref={containerRef} className="relative w-full">
      <div className="flex w-full items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-transparent shadow-md shadow-black/20 transition-all hover:border-[#14b8a6]/70 [color-scheme:light]">
        <GoogleLogin
          key={buttonWidth}
          theme="outline"
          shape="rectangular"
          size="large"
          text="continue_with"
          logo_alignment="center"
          width={String(buttonWidth)}
          onSuccess={handleGoogleSuccess}
          onError={handleGoogleError}
        />
      </div>

      {isPending && (
        <div className="absolute inset-0 flex items-center justify-center gap-2 rounded-xl border border-[#14b8a6]/40 bg-[#091d31]/95 text-sm font-medium text-white backdrop-blur-xs">
          <Loader2 className="h-4 w-4 animate-spin text-[#14b8a6]" />
          <span>Signing you in with Google...</span>
        </div>
      )}
    </div>
  );
}
