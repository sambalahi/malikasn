import { NextResponse } from "next/server";
import { type OrgNode } from "@/lib/data/organigramme";
import { getOrgTree, saveOrgTree } from "@/lib/data/organigramme-store";
import { getAdminContext } from "@/lib/admin-context";
import { checkServiceOrgEdit, can, MODULES, ACTIONS } from "@/lib/rbac";
import { writeAudit, clientIp } from "@/lib/audit";

export async function GET() {
  try {
    const tree = await getOrgTree();
    return NextResponse.json({ ok: true, tree });
  } catch {
    return NextResponse.json(
      { error: "Service temporairement indisponible" },
      { status: 503 }
    );
  }
}

export async function POST(req: Request) {
  const ctx = await getAdminContext();
  if (!ctx) {
    return NextResponse.json(
      { ok: false, error: "Accès réservé à l'administration." },
      { status: 401 },
    );
  }

  const actor = { role: ctx.user.role, service: ctx.user.service };
  if (!can(actor, MODULES.ORGANIGRAMME, ACTIONS.EDIT)) {
    return NextResponse.json(
      { ok: false, error: "Accès refusé : vous ne gérez pas l'organigramme." },
      { status: 403 },
    );
  }

  try {
    const body = await req.json();
    const tree = body?.tree as OrgNode | undefined;
    if (
      !tree ||
      typeof tree !== "object" ||
      typeof tree.id !== "string" ||
      !Array.isArray(tree.children)
    ) {
      return NextResponse.json({ error: "Arbre invalide" }, { status: 422 });
    }

    // Un agent de service ne peut modifier que la fiche des postes de SON
    // service (photo, prénom, nom, service, départements…), jamais
    // l'arborescence ni les postes des autres services.
    if (actor.role === "SERVICE_ADMIN" && actor.service) {
      const before = await getOrgTree();
      const error = checkServiceOrgEdit(
        before as unknown as Parameters<typeof checkServiceOrgEdit>[0],
        tree as unknown as Parameters<typeof checkServiceOrgEdit>[0],
        actor.service,
        actor.role
      );
      if (error) {
        void writeAudit({
          action: "ORGANIGRAMME_EDIT_DENIED",
          module: "organigramme",
          result: "DENIED",
          email: ctx.user.email,
          userId: ctx.user.id,
          ip: clientIp(req),
          data: { reason: error, service: actor.service },
        });
        return NextResponse.json(
          { ok: false, error: `Accès refusé : ${error}` },
          { status: 403 },
        );
      }
    }

    await saveOrgTree(tree);
    void writeAudit({
      action: "ORGANIGRAMME_SAVE",
      module: "organigramme",
      result: "OK",
      email: ctx.user.email,
      userId: ctx.user.id,
      ip: clientIp(req),
      data: { service: actor.service ?? "super", posts: countPosts(tree) },
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Erreur de publication" }, { status: 500 });
  }
}

function countPosts(tree: OrgNode): number {
  return 1 + tree.children.reduce((sum, c) => sum + countPosts(c), 0);
}