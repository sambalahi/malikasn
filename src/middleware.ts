import { NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/session";

export const config = {
  matcher: ["/admin/:path*"],
};

const SUPER_ONLY_PREFIXES = ["/admin/utilisateurs", "/admin/audit", "/admin/parametres"];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // La page de connexion reste accessible sans session.
  if (pathname === "/admin/login") return NextResponse.next();

  const token = req.cookies.get(SESSION_COOKIE)?.value;
  const identity = token ? await verifySessionToken(token) : null;
  if (identity) {
    const isSuper = identity.role === "SUPER_ADMIN" || identity.role === "ADMIN";
    const orgAllowed =
      isSuper || (identity.role === "SERVICE_ADMIN" && identity.service === "communication");

    if (SUPER_ONLY_PREFIXES.some((p) => pathname.startsWith(p)) && !isSuper) {
      return NextResponse.redirect(new URL("/admin/dashboard", req.url));
    }
    if (pathname.startsWith("/admin/organigramme") && !orgAllowed) {
      return NextResponse.redirect(new URL("/admin/dashboard", req.url));
    }
    return NextResponse.next();
  }

  const loginUrl = new URL("/admin/login", req.url);
  loginUrl.search = "";
  return NextResponse.redirect(loginUrl);
}