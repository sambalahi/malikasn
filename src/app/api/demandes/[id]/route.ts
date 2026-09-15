import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminContext } from "@/lib/admin-context";
import { demandesScope } from "@/lib/rbac";
import { writeAudit, clientIp } from "@/lib/audit";

const ALLOWED = ["RECU", "EN_COURS", "A_COMPLETER", "VALIDEE", "REJETEE", "TERMINEE"];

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
    const existing = await prisma.demande.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ ok: false, error: "Dossier introuvable" }, { status: 404 });
    }
    const scope = demandesScope({ role: ctx.user.role, service: ctx.user.service });
    if (scope !== null && !scope.includes(existing.serviceSlug)) {
      return NextResponse.json({ ok: false, error: "Accès refusé : dossier hors de votre service." }, { status: 403 });
    }
    const updated = await prisma.demande.update({ where: { id }, data: { status } });
    void writeAudit({
      action: "DEMANDE_STATUS",
      module: "demarches",
      objectType: "demande",
      objectId: existing.trackingCode,
      result: "OK",
      email: ctx.user.email,
      userId: ctx.user.id,
      ip: clientIp(req),
      data: { from: existing.status, to: status },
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
    const existing = await prisma.demande.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json({ ok: false, error: "Dossier introuvable" }, { status: 404 });
    }
    const scope = demandesScope({ role: ctx.user.role, service: ctx.user.service });
    if (scope !== null && !scope.includes(existing.serviceSlug)) {
      return NextResponse.json({ ok: false, error: "Accès refusé : dossier hors de votre service." }, { status: 403 });
    }
    await prisma.demande.delete({ where: { id } });
    void writeAudit({
      action: "DEMANDE_DELETE",
      module: "demarches",
      objectType: "demande",
      objectId: existing.trackingCode,
      result: "OK",
      email: ctx.user.email,
      userId: ctx.user.id,
      ip: clientIp(req),
    });
    return NextResponse.json({ ok: true, message: "Dossier supprimé." });
  } catch {
    return NextResponse.json({ ok: false, error: "Erreur serveur" }, { status: 500 });
  }
}