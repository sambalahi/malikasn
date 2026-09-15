import { NextResponse } from "next/server";
import { mkdir, writeFile, unlink } from "fs/promises";
import { randomUUID } from "crypto";
import path from "path";
import { prisma } from "@/lib/prisma";
import { requireCan } from "@/lib/admin-context";
import { writeAudit, clientIp } from "@/lib/audit";
import {
  ACCEPTED_IMAGE_MIMES,
  MAX_IMAGE_BYTES,
  sniffImageMime,
  extFromMime,
  imageErrorReason,
} from "@/lib/upload";

const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

export async function GET(req: Request) {
  const guard = await requireCan("medias", "view");
  if (!guard.ok) return guard.res;

  const url = new URL(req.url);
  const takeRaw = Number(url.searchParams.get("take") ?? "100");
  const take = Number.isFinite(takeRaw) ? Math.min(Math.max(takeRaw, 1), 500) : 100;

  const rows = await prisma.media.findMany({
    orderBy: { createdAt: "desc" },
    take,
    select: {
      id: true,
      filename: true,
      path: true,
      mimeType: true,
      size: true,
      alt: true,
      createdAt: true,
      uploader: { select: { email: true } },
    },
  });
  return NextResponse.json({ ok: true, data: rows });
}

export async function POST(req: Request) {
  const guard = await requireCan("medias", "create");
  if (!guard.ok) return guard.res;
  const { ctx } = guard;

  try {
    let form: FormData;
    try {
      form = await req.formData();
    } catch {
      return NextResponse.json({ ok: false, error: "Requête invalide." }, { status: 400 });
    }
    const file = form.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ ok: false, error: "Aucun fichier fourni." }, { status: 400 });
    }

    const size = file.size;
    const bytes = new Uint8Array(await file.arrayBuffer());
    const mime = sniffImageMime(bytes);
    const reason = imageErrorReason(size, mime);
    if (reason) {
      await writeAudit({
        action: "MEDIA_UPLOAD_REJECTED",
        module: "medias",
        objectType: "media",
        result: "REJECTED",
        email: ctx.user.email,
        userId: ctx.user.id,
        ip: clientIp(req),
        data: { filename: file.name, size, wrongType: file.type },
      });
      return NextResponse.json({ ok: false, error: reason }, { status: 415 });
    }
    if (!mime || !ACCEPTED_IMAGE_MIMES.includes(mime as (typeof ACCEPTED_IMAGE_MIMES)[number])) {
      return NextResponse.json({ ok: false, error: "Format non autorisé." }, { status: 415 });
    }

    await mkdir(UPLOADS_DIR, { recursive: true });
    const id = randomUUID();
    const ext = extFromMime(mime);
    const filename = `${id}${ext}`;
    const uploadPath = path.join(UPLOADS_DIR, filename);

    const alt = typeof form.get("alt") === "string" ? String(form.get("alt")).trim() : undefined;

    await writeFile(uploadPath, Buffer.from(bytes));
    await prisma.media.create({
      data: {
        filename: file.name,
        path: `/uploads/${filename}`,
        mimeType: mime,
        size,
        alt: alt || null,
        uploaderUserId: ctx.user.id,
      },
    });
    void writeAudit({
      action: "MEDIA_UPLOAD",
      module: "medias",
      objectType: "media",
      objectId: filename,
      result: "OK",
      email: ctx.user.email,
      userId: ctx.user.id,
      ip: clientIp(req),
      data: { filename: file.name, path: `/uploads/${filename}`, size, mime },
    });

    return NextResponse.json({ ok: true, path: `/uploads/${filename}`, mimeType: mime }, { status: 201 });
  } catch {
    return NextResponse.json({ ok: false, error: "L'upload a échoué. Réessayez." }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const guard = await requireCan("medias", "delete");
  if (!guard.ok) return guard.res;
  const { ctx } = guard;

  const url = new URL(req.url);
  const mediaPath = url.searchParams.get("path");
  if (!mediaPath || !mediaPath.startsWith("/uploads/")) {
    return NextResponse.json({ ok: false, error: "Chemin invalide." }, { status: 400 });
  }

  try {
    const filename = mediaPath.replace(/^\/uploads\//, "");
    // Sécurité : le nom de fichier est généré par nous (uuid.xxx), on refuse
    // tout séparateur de chemin/navigation.
    if (!/^[a-zA-Z0-9-]+\.(jpg|png|webp)$/.test(filename)) {
      return NextResponse.json({ ok: false, error: "Chemin invalide." }, { status: 400 });
    }
    const count = await prisma.media.count({ where: { path: mediaPath } });
    if (count === 0) {
      return NextResponse.json({ ok: false, error: "Fichier inconnu." }, { status: 404 });
    }
    const existing = await prisma.media.deleteMany({ where: { path: mediaPath } });
    try {
      await unlink(path.join(UPLOADS_DIR, filename));
    } catch {
      // fichier déjà absent : on ne bloque pas
    }
    void writeAudit({
      action: "MEDIA_DELETE",
      module: "medias",
      objectType: "media",
      objectId: filename,
      result: "OK",
      email: ctx.user.email,
      userId: ctx.user.id,
      ip: clientIp(req),
      data: { removed: existing.count, path: mediaPath },
    });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Erreur serveur." }, { status: 500 });
  }
}