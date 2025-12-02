import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const isAuthPage = (pathname: string) => {
  return pathname.startsWith("/login") || pathname.startsWith("/register");
};

const isAdminRoute = (pathname: string) => {
  return pathname.startsWith("/api/users") || pathname.startsWith("/users");
};

const isUserRoute = (pathname: string) => {
  return (
    pathname.startsWith("/api/rooms") ||
    pathname.startsWith("/rooms") ||
    pathname.startsWith("/api/bookings") ||
    pathname.startsWith("/bookings")
  );
};

export async function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const { pathname } = request.nextUrl;

  // If the user is authenticated, check their role and redirect if necessary
  if (token) {
    try {
      const secret = new TextEncoder().encode(process.env.JWT_SECRET!);
      const { payload } = await jwtVerify(token, secret);

      // If the user is not an admin and tries to access an admin route, deny access
      if (payload.role !== "admin" && isAdminRoute(pathname)) {
        if (pathname.startsWith("/api")) {
          return NextResponse.json({ error: "Forbidden" }, { status: 403 });
        }
        return NextResponse.redirect(new URL("/", request.url));
      }

      // If the user is authenticated and tries to access an auth page, redirect to home
      if (isAuthPage(pathname)) {
        return NextResponse.redirect(new URL("/", request.url));
      }

      return NextResponse.next();
    } catch {
      // If the token is invalid, proceed to the normal unauthenticated flow
    }
  }

  // If the user is not authenticated and tries to access a protected page, redirect to login
  if (!token && !isAuthPage(pathname)) {
    if (
      pathname.startsWith("/api") ||
      isAdminRoute(pathname) ||
      isUserRoute(pathname)
    ) {
      if (pathname.startsWith("/api")) {
        return NextResponse.json(
          { error: "Authentication required" },
          { status: 401 }
        );
      }
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/api/rooms/:path*",
    "/api/bookings/:path*",
    "/api/users",
    "/rooms",
    "/bookings",
    "/users",
    "/login",
    "/register",
  ],
};
