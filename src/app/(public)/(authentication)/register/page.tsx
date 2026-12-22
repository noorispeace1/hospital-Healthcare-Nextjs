import Logo from "@/assets/svg/Logo";
import { RegisterForm } from "@/components/form/register-form";
import Link from "next/link";
import { Suspense } from "react";

export default function RegisterPage() {
  return (
    <div className="grid min-h-svh bg-[#071a2b] lg:grid-cols-2">
      <div className="flex flex-col gap-6 p-6 md:p-10">
        <div className="flex justify-center gap-2 md:justify-start">
          <Link href="/" className="flex items-center gap-2.5 font-semibold">
            <Logo />
            <div className="flex flex-col leading-none">
              <span className="text-lg font-bold tracking-tight text-white">
                Sync <span className="text-[#14b8a6]">Healthcare</span>
              </span>
              <span className="text-[10px] font-medium uppercase tracking-widest text-slate-400">
                Synchronized Medical Care
              </span>
            </div>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-md">
            <Suspense
              fallback={
                <div className="rounded-2xl border border-white/10 bg-[#0d263e] p-8 text-center text-sm text-slate-300">
                  Loading form...
                </div>
              }
            >
              <RegisterForm />
            </Suspense>
          </div>
        </div>
      </div>
      <div className="relative hidden overflow-hidden lg:block">
        <img
          src="/register.jpg"
          alt="Sync Healthcare patient registration"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071a2b]/65 via-[#071a2b]/15 to-transparent" />
      </div>
    </div>
  );
}
