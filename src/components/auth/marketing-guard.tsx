"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import AuthGuard from "./auth-guard";

const protectedMarketingPrefixes = ["/checkout", "/slots"];

export default function MarketingRouteGuard({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();

  const requiresAuth = protectedMarketingPrefixes.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );

  if (requiresAuth) {
    return <AuthGuard>{children}</AuthGuard>;
  }

  return <>{children}</>;
}
