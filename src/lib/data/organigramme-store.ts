import { prisma } from "@/lib/prisma";
import { type OrgNode, DEFAULT_ORG_TREE } from "@/lib/data/organigramme";

const ROW_ID = 1;

function parseTree(raw: string | null | undefined): OrgNode | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as OrgNode;
    if (parsed && typeof parsed.id === "string" && Array.isArray(parsed.children)) {
      return parsed;
    }
  } catch {}
  return null;
}

export async function getOrgTree(): Promise<OrgNode> {
  try {
    const row = await prisma.organigramme.findUnique({ where: { id: ROW_ID } });
    const parsed = parseTree(row?.data);
    if (parsed) return normalizeTree(parsed);
  } catch {}
  return normalizeTree(DEFAULT_ORG_TREE);
}

/** Garantit les champs d'affichage (photo officielle du Maire, état actif). */
function normalizeTree(tree: OrgNode): OrgNode {
  const fix = (n: OrgNode): OrgNode => {
    const head = n.head
      ? { ...n.head, active: n.head.active ?? true }
      : undefined;
    if (n.id === "maire" && head && !head.photo) {
      head.photo = "/images/hero-maire.jpg";
    }
    return { ...n, head, children: n.children.map(fix) };
  };
  return fix(tree);
}

export async function saveOrgTree(tree: OrgNode): Promise<void> {
  await prisma.organigramme.upsert({
    where: { id: ROW_ID },
    update: { data: JSON.stringify(tree) },
    create: { id: ROW_ID, data: JSON.stringify(tree) },
  });
}