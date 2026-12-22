"use client";

import { useForm } from "@tanstack/react-form";
import { Eye, EyeClosed, Stethoscope } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useGetMe, useLogin } from "@/hooks";
import { loginSchema } from "@/validation";
import GoogleLoginComponent from "../modules/google-login/GoogleLogin";
import { Button } from "../ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { Spinner } from "../ui/spinner";
import { toast } from "../ui/toast";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const { data: meData } = useGetMe();

  const getSafeRedirect = () => {
    if (typeof window === "undefined") return "";
    const raw = new URLSearchParams(window.location.search).get("redirect");
    if (
      raw &&
      raw.startsWith("/") &&
      !raw.startsWith("//") &&
      !raw.startsWith("/login") &&
      !raw.startsWith("/register")
    ) {
      return raw;
    }
    return "";
  };

  useEffect(() => {
    if (meData?.data) {
      const role = meData.data.role;
      const next = getSafeRedirect();
      if (next) {
        window.location.href = next;
      } else if (role === "SUPER_ADMIN" || role === "ADMIN") {
        router.replace("/admin");
      } else if (role === "DOCTOR") {
        router.replace("/doctor");
      } else {
        router.replace("/");
      }
    }
  }, [meData, router]);

  const { mutate: login, isPending: loginPending } = useLogin();

  const form = useForm({
    defaultValues: {
      email: "superadmin@gmail.com",
      password: "Super@admin12345",
    },
    validators: {
      onSubmit: loginSchema,
    },
    onSubmit: ({ value }) => {
      const loginData = {
        email: value.email,
        password: value.password,
      };

      login(loginData, {
        onSuccess: (res: any) => {
          toast.add({
            title: "Login Success",
            description: "Welcome back",
            type: "success",
          });
          const role = res?.data?.user?.role;
          const next = getSafeRedirect();
          if (next) {
            window.location.href = next;
          } else if (role === "SUPER_ADMIN" || role === "ADMIN") {
            window.location.href = "/admin";
          } else if (role === "DOCTOR") {
            window.location.href = "/doctor";
          } else {
            window.location.href = "/";
          }
        },
        onError: (err) => {
          toast.add({
            title: "Authorization failure",
            description:
              err.message || "Something went wrong. Please try again",
            type: "error",
          });
        },
      });
    },
  });

  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-[#0d263e] p-6 shadow-2xl shadow-black/35 sm:p-8">
      <div className="flex flex-col items-center gap-1.5 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-white">
          Login to your account
        </h1>
        <p className="text-balance text-sm text-slate-300">
          Enter your credentials or continue directly with Google
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <FieldGroup className="gap-4">
          <form.Field name="email">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel
                    htmlFor={field.name}
                    className="text-xs font-semibold uppercase tracking-wide text-slate-200"
                  >
                    Email
                  </FieldLabel>
                  <Input
                    id={field.name}
                    name={field.name}
                    placeholder="you@example.com"
                    onChange={(e) => field.handleChange(e.target.value)}
                    onBlur={field.handleBlur}
                    value={field.state.value}
                    autoComplete="off"
                    aria-invalid={isInvalid}
                    className="h-11 rounded-xl border border-white/15 bg-[#091d31] px-3.5 text-sm text-white placeholder:text-slate-400 focus-visible:border-[#14b8a6] focus-visible:ring-[#14b8a6]/30"
                  />
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>

          <form.Field name="password">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;

              return (
                <Field data-invalid={isInvalid}>
                  <FieldLabel
                    htmlFor={field.name}
                    className="text-xs font-semibold uppercase tracking-wide text-slate-200"
                  >
                    Password
                  </FieldLabel>
                  <div className="relative">
                    <Input
                      id={field.name}
                      name={field.name}
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      onChange={(e) => field.handleChange(e.target.value)}
                      onBlur={field.handleBlur}
                      value={field.state.value}
                      autoComplete="off"
                      aria-invalid={isInvalid}
                      className="h-11 rounded-xl border border-white/15 bg-[#091d31] px-3.5 pr-10 text-sm text-white placeholder:text-slate-400 focus-visible:border-[#14b8a6] focus-visible:ring-[#14b8a6]/30"
                    />
                    <button
                      className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-slate-400 transition-colors hover:text-white"
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? (
                        <EyeClosed className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </button>
                  </div>
                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>

          <Button
            disabled={loginPending}
            type="submit"
            className="mt-1 h-11 w-full cursor-pointer rounded-xl border border-[#14b8a6]/30 bg-gradient-to-r from-[#0284c7] to-[#0d9488] text-sm font-semibold text-white shadow-lg shadow-[#0284c7]/25 transition-all hover:from-[#0369a1] hover:to-[#0f766e]"
          >
            {loginPending ? (
              <>
                <Spinner /> Submitting...
              </>
            ) : (
              "Sign In"
            )}
          </Button>
        </FieldGroup>
      </form>

      {/* Clean Dark Divider */}
      <div className="relative flex items-center gap-3 py-0.5">
        <div className="h-px flex-1 bg-white/10" />
        <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
          Or continue with
        </span>
        <div className="h-px flex-1 bg-white/10" />
      </div>

      {/* Bordered Full-Width Direct Google Sign-In */}
      <Suspense
        fallback={
          <div className="h-12 w-full animate-pulse rounded-xl border border-white/10 bg-[#091d31]" />
        }
      >
        <GoogleLoginComponent />
      </Suspense>

      <div className="text-center text-sm text-slate-300">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-semibold text-[#14b8a6] underline underline-offset-4 transition-colors hover:text-[#5eead4]"
        >
          Register
        </Link>
      </div>

      {/* Become a Doctor CTA */}
      <div className="pt-1">
        <Link
          href="/apply"
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#14b8a6]/30 bg-[#14b8a6]/10 px-4 py-2.5 text-center text-xs font-semibold text-[#5eead4] transition-all hover:border-[#14b8a6]/60 hover:bg-[#14b8a6]/20"
        >
          <Stethoscope className="h-4 w-4 shrink-0" />
          <span>Are you a Doctor? Become a Doctor (Apply Now)</span>
        </Link>
      </div>
    </div>
  );
}
