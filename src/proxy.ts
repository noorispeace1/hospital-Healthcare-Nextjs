import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const token = request.cookies.get("accessToken")?.value;
  const { pathname } = request.nextUrl;

  const authRoutes = ["/login", "/register", "/apply"];

  const isAuthRoute = authRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  const protectedRoutes = [
    "/admin",
    "/doctor",
    "/patient",
    "/checkout",
    "/slots",
    "/profile",
    "/appointments",
  ];
  const isProtectedRoute = protectedRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  // 1. If logged in and visits login/register/apply -> hide them and redirect to home "/"
  if (token && isAuthRoute) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // 2. If NOT logged in and visits protected dashboard/checkout -> redirect to "/login"
  if (!token && isProtectedRoute) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/doctor/:path*",
    "/patient/:path*",
    "/checkout/:path*",
    "/slots/:path*",
    "/profile/:path*",
    "/appointments/:path*",
    "/login",
    "/register/:path*",
    "/apply/:path*",
  ],
};
