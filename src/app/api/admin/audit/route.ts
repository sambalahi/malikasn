import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireSuper } from "@/lib/admin-context";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const guard = await requireSuper();
  if (!guard.ok) return guard.res;

  const url = new URL(req.url);
  const mod = url.searchParams.get("module") ?? undefined;
  const action = url.searchParams.get("action") ?? undefined;
  const takeRaw = Number(url.searchParams.get("take") ?? "200");
  const take = Number.isFinite(takeRaw) ? Math.min(Math.max(takeRaw, 1), 500) : 200;

  const logsRaw = await prisma.auditLog.findMany({
    where: {
      ...(mod ? { module: mod } : {}),
      ...(action ? { action } : {}),
    },
    orderBy: { createdAt: "desc" },
    take,
  });

  const userIds = [...new Set(logsRaw.map((l) => l.userId).filter(Boolean))] as string[];
  const users = userIds.length
    ? await prisma.user.findMany({ where: { id: { in: userIds } }, select: { id: true, email: true } })
    : [];
  const emailById = new Map(users.map((u) => [u.id, u.email]));
  const logs = logsRaw.map((l) => ({
    ...l,
    user: l.userId ? { email: emailById.get(l.userId) ?? null } : null,
  }));

  return NextResponse.json({ ok: true, data: logs });
}