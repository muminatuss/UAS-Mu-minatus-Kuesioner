import { NextResponse } from "next/server";
import { adminEmails, auth } from "@/src/auth";

export default auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth?.user;
  const userEmail = req.auth?.user?.email;
  const isAdminRoute = nextUrl.pathname.startsWith("/admin");
  const isAdminApiRoute = nextUrl.pathname.startsWith("/api/admin");

  if (!isLoggedIn) {
    if (isAdminApiRoute) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    if (isAdminRoute) {
      return NextResponse.redirect(new URL("/api/auth/signin", req.url));
    }
  }

  if (isLoggedIn && userEmail && !adminEmails.includes(userEmail)) {
    if (isAdminApiRoute) {
      return NextResponse.json(
        { message: "Forbidden: Akun Anda tidak memiliki akses sebagai admin." },
        { status: 403 }
      );
    }

    if (isAdminRoute) {
      return NextResponse.redirect(new URL("/admin?unauthorized=1", req.url));
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
