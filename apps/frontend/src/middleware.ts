import { NextResponse, type NextRequest } from "next/server";
import { verifyAccessToken } from "@/lib/auth";

export function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // Public routes
    if (
        pathname.startsWith("/api/auth") ||
        pathname.startsWith("/api/track") ||
        pathname === "/" ||
        pathname.startsWith("/login") ||
        pathname.startsWith("/register") ||
        pathname.startsWith("/p/") // Product pages / Tracking links
    ) {
        return NextResponse.next();
    }

    const authHeader = request.headers.get("authorization");
    let token = authHeader?.split(" ")[1];

    // Fallback to cookie for browser navigation
    if (!token) {
        token = request.cookies.get("token")?.value;
    }

    if (!token) {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    const payload: any = verifyAccessToken(token);
    if (!payload) {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    // RBAC checks
    const role = payload.role?.toUpperCase();

    if (pathname.startsWith("/admin") && role !== "ADMIN") {
        return NextResponse.redirect(new URL("/unauthorized", request.url));
    }

    if (pathname.startsWith("/seller") && role !== "SELLER" && role !== "ADMIN") {
        return NextResponse.redirect(new URL("/unauthorized", request.url));
    }

    if (pathname.startsWith("/marketer") && role !== "MARKETER" && role !== "ADMIN") {
        return NextResponse.redirect(new URL("/unauthorized", request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/admin/:path*",
        "/seller/:path*",
        "/marketer/:path*",
        "/api/admin/:path*",
        "/api/seller/:path*",
        "/api/marketer/:path*",
    ],
};
