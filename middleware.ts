import { type NextRequest, NextResponse } from "next/server"

export function middleware(request: NextRequest) {
  const isAuthenticated = request.cookies.get("isAuthenticated")?.value === "true"
  const userType = request.cookies.get("userType")?.value

  const { pathname } = request.nextUrl

  const protectedRoutes = {
    admin: /^\/admin/,
    provider: /^\/provider/,
    customer: /^\/dashboard/,
  }

  const isAdminRoute = protectedRoutes.admin.test(pathname)
  const isProviderRoute = protectedRoutes.provider.test(pathname)
  const isCustomerRoute = protectedRoutes.customer.test(pathname)

  // If accessing protected route without authentication, redirect to login
  if ((isAdminRoute || isProviderRoute || isCustomerRoute) && !isAuthenticated) {
    return NextResponse.redirect(new URL("/auth/login", request.url))
  }

  // Verify user type matches route
  if (isAdminRoute && userType !== "admin") {
    return NextResponse.redirect(new URL("/auth/login", request.url))
  }

  if (isProviderRoute && userType !== "provider") {
    return NextResponse.redirect(new URL("/auth/login", request.url))
  }

  if (isCustomerRoute && userType !== "customer") {
    return NextResponse.redirect(new URL("/auth/login", request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/admin/:path*", "/provider/:path*", "/dashboard/:path*"],
}
