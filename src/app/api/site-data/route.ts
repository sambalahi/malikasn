import { NextResponse } from "next/server";
import {
  isContentKey,
  getCollection,
  writeCollection,
} from "@/lib/data/site-store";
import { requireCan } from "@/lib/admin-context";
import { MODULES } from "@/lib/rbac";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const key = searchParams.get("key");

  if (!key || !isContentKey(key)) {
    return NextResponse.json({ ok: false, error: "Clé de contenu inconnue." }, { status: 400 });
  }

  const data = await getCollection(key, null);
  return NextResponse.json({ ok: true, key, data });
}

export async function POST(request: Request) {
  const guard = await requireCan(MODULES.CONTENUS, "publish");
  if (!guard.ok) return guard.res;

  let body: { key?: string; data?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "JSON invalide." }, { status: 400 });
  }

  if (!body.key || !isContentKey(body.key)) {
    return NextResponse.json({ ok: false, error: "Clé de contenu inconnue." }, { status: 400 });
  }

  if (body.data === undefined || body.data === null) {
    return NextResponse.json({ ok: false, error: "Contenu vide." }, { status: 400 });
  }

  if (!(typeof body.data === "object")) {
    return NextResponse.json({ ok: false, error: "Contenu invalide." }, { status: 400 });
  }

  try {
    await writeCollection(body.key, body.data);
    return NextResponse.json({ ok: true, key: body.key });
  } catch {
    return NextResponse.json({ ok: false, error: "Écriture impossible." }, { status: 500 });
  }
}