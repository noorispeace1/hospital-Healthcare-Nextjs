import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const token = request.cookies.get("accessToken")?.value;
  const { pathname, search } = request.nextUrl;

  const authRoutes = ["/login", "/register", "/apply"];

  const isAuthRoute = authRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  const protectedRoutes = [
    "/admin",
    "/doctor",
    "/patient",
    "/doctors",
    "/products",
    "/specialties",
    "/specialists",
    "/checkout",
    "/slots",
    "/profile",
    "/appointments",
  ];
  const isProtectedRoute = protectedRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  // 1. If already signed in and visits login/register/apply -> redirect home "/"
  if (token && isAuthRoute) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // 2. If NOT signed in and visits protected page -> redirect to "/login?redirect=..."
  if (!token && isProtectedRoute) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", `${pathname}${search || ""}`);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/doctor/:path*",
    "/patient/:path*",
    "/doctors",
    "/doctors/:path*",
    "/products",
    "/products/:path*",
    "/specialties",
    "/specialties/:path*",
    "/specialists",
    "/specialists/:path*",
    "/checkout/:path*",
    "/slots/:path*",
    "/profile/:path*",
    "/appointments/:path*",
    "/login",
    "/register/:path*",
    "/apply/:path*",
  ],
};
