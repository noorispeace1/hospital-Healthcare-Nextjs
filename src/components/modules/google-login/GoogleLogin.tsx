"use client";

import { useQueryClient } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { GoogleLogin } from "@react-oauth/google";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "@/components/ui/toast";
import { useGoogleOAuth } from "@/hooks";

export default function GoogleLoginComponent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const { mutate: googleLogin, isPending } = useGoogleOAuth();
  const redirectParam = searchParams.get("redirect");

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
            description: "Welcome back to Sync Healthcare",
            type: "success",
          });
          await queryClient.invalidateQueries({ queryKey: ["user"] });
          router.refresh();
          const role = res?.data?.user?.role;
          if (role === "SUPER_ADMIN" || role === "ADMIN") {
            router.push("/admin");
          } else if (role === "DOCTOR") {
            router.push("/doctor");
          } else {
            router.push(
              redirectParam &&
                redirectParam.startsWith("/") &&
                !redirectParam.startsWith("/patient")
                ? redirectParam
                : "/",
            );
          }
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
        "Could not connect to Google. Please allow popups and try again.",
      type: "error",
    });
  };

  return (
    <div className="relative w-full">
      <div className="flex w-full items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-white p-1 shadow-md shadow-black/20 transition-all hover:border-[#14b8a6]/70 hover:shadow-[#14b8a6]/15">
        <div className="flex w-full justify-center [color-scheme:light]">
          <GoogleLogin
            theme="outline"
            shape="rectangular"
            size="large"
            text="continue_with"
            logo_alignment="center"
            width="320"
            onSuccess={handleGoogleSuccess}
            onError={handleGoogleError}
          />
        </div>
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
