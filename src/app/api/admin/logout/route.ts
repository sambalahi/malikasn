import { NextResponse } from "next/server";
import { getAdminContext } from "@/lib/admin-context";
import { writeAudit } from "@/lib/audit";
import { SESSION_COOKIE } from "@/lib/session";

export async function POST() {
  const ctx = await getAdminContext();
  if (ctx) {
    void writeAudit({
      action: "LOGOUT",
      module: "auth",
      email: ctx.user.email,
      userId: ctx.user.id,
    });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return res;
}