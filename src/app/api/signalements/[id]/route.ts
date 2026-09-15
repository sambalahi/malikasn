import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminContext } from "@/lib/admin-context";
import { signalementsScope } from "@/lib/rbac";
import { writeAudit, clientIp } from "@/lib/audit";

const ALLOWED = ["RECU", "EN_COURS_ANALYSE", "TRANSMIS_SERVICE", "EN_INTERVENTION", "RESOLU"];

function inScope(category: string, scope: string[]): boolean {
  return scope.some((k) => category.trim().toLowerCase().includes(k.toLowerCase()));
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const ctx = await getAdminContext();
  if (!ctx) {
    return NextResponse.json({ ok: false, error: "Accès réservé à l'administration." }, { status: 401 });
  }
  const { id } = await params;
  try {
    const body = await req.json();
    const status = String(body?.status ?? "");
    if (!ALLOWED.includes(status)) {
      return NextResponse.json({ ok: false, error: "Statut invalide" }, { status: 422 });
    }
    const existing = await prisma.signalement.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ ok: false, error: "Signalement introuvable" }, { status: 404 });
    }
    const scope = signalementsScope({ role: ctx.user.role, service: ctx.user.service });
    if (scope !== null && !inScope(existing.category, scope)) {
      return NextResponse.json({ ok: false, error: "Accès refusé : signalement hors de votre service." }, { status: 403 });
    }
    const updated = await prisma.signalement.update({ where: { id }, data: { status } });
    void writeAudit({
      action: "SIGNALEMENT_STATUS",
      module: "signalements",
      objectType: "signalement",
      objectId: existing.trackingCode,
      result: "OK",
      email: ctx.user.email,
      userId: ctx.user.id,
      ip: clientIp(req),
      data: { from: existing.status, to: status, category: existing.category },
    });
    return NextResponse.json({ ok: true, data: updated });
  } catch {
    return NextResponse.json({ ok: false, error: "Erreur serveur" }, { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const ctx = await getAdminContext();
  if (!ctx) {
    return NextResponse.json({ ok: false, error: "Accès réservé à l'administration." }, { status: 401 });
  }
  const { id } = await params;
  try {
    const existing = await prisma.signalement.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ ok: false, error: "Signalement introuvable" }, { status: 404 });
    }
    const scope = signalementsScope({ role: ctx.user.role, service: ctx.user.service });
    if (scope !== null && !inScope(existing.category, scope)) {
      return NextResponse.json({ ok: false, error: "Accès refusé : signalement hors de votre service." }, { status: 403 });
    }
    await prisma.signalement.delete({ where: { id } });
    void writeAudit({
      action: "SIGNALEMENT_DELETE",
      module: "signalements",
      objectType: "signalement",
      objectId: existing.trackingCode,
      result: "OK",
      email: ctx.user.email,
      userId: ctx.user.id,
      ip: clientIp(req),
    });
    return NextResponse.json({ ok: true, message: "Signalement supprimé." });
  } catch {
    return NextResponse.json({ ok: false, error: "Erreur serveur" }, { status: 500 });
  }
}