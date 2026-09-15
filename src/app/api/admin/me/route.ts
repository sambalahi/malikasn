import { NextResponse } from "next/server";
import { getAdminContext } from "@/lib/admin-context";

export async function GET() {
  const ctx = await getAdminContext();
  if (!ctx) {
    return NextResponse.json({ ok: false, error: "Session invalide ou compte désactivé." }, { status: 401 });
  }
  return NextResponse.json({
    ok: true,
    user: {
      email: ctx.user.email,
      name: ctx.user.name,
      role: ctx.user.role,
      service: ctx.user.service ?? null,
      firstName: ctx.user.firstName,
      lastName: ctx.user.lastName,
      department: ctx.user.department,
      isSuper: ctx.isSuper,
      modules: ctx.modules,
    },
  });
}