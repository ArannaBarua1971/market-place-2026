import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { auth } from "@/lib/auth"

type Role = "user" | "seller" | "admin"

const LOGIN_PATH = "/login"

// Every path the proxy guards. Listing them explicitly keeps /api/auth/*
// (better-auth), static assets, and the public storefront untouched.
export const config = {
  matcher: ["/dashboard/:path*", "/payment/:path*", "/api/checkout_sessions"],
}

const dashboardFor = (role: Role) => `/dashboard/${role}`

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Reads the better-auth session from the request cookie. The session token is
  // never rotated on refresh, so dropping the response cookies here is safe.
  const session = await auth.api
    .getSession({ headers: request.headers })
    .catch(() => null)

  // No session → no dashboard and no checkout.
  if (!session?.user) {
    return NextResponse.redirect(new URL(LOGIN_PATH, request.url))
  }

  // Checkout only requires being signed in — any role may pay.
  if (pathname.startsWith("/payment") || pathname === "/api/checkout_sessions") {
    return NextResponse.next()
  }

  const rawRole = (session.user as { role?: string }).role
  const role: Role = rawRole === "seller" || rawRole === "admin" ? rawRole : "user"
  const own = dashboardFor(role)

  // /dashboard/profile is shared by every role.
  if (pathname === "/dashboard/profile") {
    return NextResponse.next()
  }

  // Bare /dashboard, or another role's dashboard → their own.
  const isOwnDashboard =
    pathname === own || pathname.startsWith(`${own}/`)
  if (!isOwnDashboard) {
    return NextResponse.redirect(new URL(own, request.url))
  }

  return NextResponse.next()
}
