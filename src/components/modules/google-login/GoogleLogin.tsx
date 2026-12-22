"use client";

import { useQueryClient } from "@tanstack/react-query";
import { toast } from "@/components/ui/toast";
import { useGoogleOAuth } from "@/hooks";
import { GoogleLogin } from "@react-oauth/google";
import { useRouter, useSearchParams } from "next/navigation";

export default function GoogleLoginComponent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryClient = useQueryClient();
  const { mutate: googleLogin } = useGoogleOAuth();
  const redirectParam = searchParams.get("redirect");

  const handleGoogleSuccess = (credentialResponse: { credential?: string }) => {
    const idToken = credentialResponse.credential;

    if (!idToken) {
      toast.add({
        title: "Google OAuth Failed",
        description: "Something went wrong. Please try again",
        type: "error",
      });
      return;
    }

    googleLogin(
      { idToken },
      {
        onSuccess: async (res: any) => {
          toast.add({
            title: "Logged in Successfully",
            description: "Welcome back",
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
            "Something went wrong. Please try again";
          toast.add({
            title: "Google OAuth Failed",
            description: msg,
            type: "error",
          });
        },
      },
    );
  };

  const handleGoogleError = () => {
    toast.add({
      title: "Google OAuth Failed",
      description: "Something went wrong. Please try again",
      type: "error",
    });
  };

  return (
    <GoogleLogin
      theme="outline"
      shape="pill"
      text="continue_with"
      onSuccess={handleGoogleSuccess}
      onError={handleGoogleError}
    />
  );
}
