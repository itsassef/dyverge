import { NextResponse, type NextRequest } from "next/server";
import {
  SESSION_COOKIE,
  WORKSPACE_PATH,
  isDemoRole,
  postLoginRedirect,
  roleCanAccessPath,
} from "@/lib/rbac";

const PUBLIC_PREFIXES = ["/_next", "/api/login", "/api/session", "/api/me"];

const LEGACY_APP_PREFIXES = ["/ceo", "/coo", "/analyst", "/cases"] as const;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (PUBLIC_PREFIXES.some((p) => pathname.startsWith(p))) {
    return NextResponse.next();
  }

  const raw = request.cookies.get(SESSION_COOKIE)?.value;
  const role = isDemoRole(raw) ? raw : undefined;

  if (pathname === "/login" && role) {
    return NextResponse.redirect(new URL(postLoginRedirect(role), request.url));
  }

  if (LEGACY_APP_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    const dest = role ? WORKSPACE_PATH : "/login";
    return NextResponse.redirect(new URL(dest, request.url));
  }

  if (pathname === "/" || pathname === "/login" || pathname === "/favicon.ico") {
    return NextResponse.next();
  }

  if (pathname.startsWith("/api") && !role) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!role) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (!roleCanAccessPath(role, pathname)) {
    if (pathname.startsWith("/api")) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
