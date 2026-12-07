import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireCan } from "@/lib/admin-context";
import { writeAudit, clientIp } from "@/lib/audit";
import {
  ACCEPTED_IMAGE_MIMES,
  MAX_IMAGE_BYTES,
  sniffImageMime,
  imageErrorReason,
} from "@/lib/upload";
import { deletePublicImage, isManagedUploadPath, storePublicImage } from "@/lib/storage";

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

    const alt = typeof form.get("alt") === "string" ? String(form.get("alt")).trim() : undefined;
    const stored = await storePublicImage(bytes, mime);

    try {
      await prisma.media.create({
        data: {
          filename: file.name,
          path: stored.path,
          mimeType: mime,
          size,
          alt: alt || null,
          uploaderUserId: ctx.user.id,
        },
      });
    } catch (err) {
      // Avoid orphaned files when DB insert fails.
      await deletePublicImage(stored.path).catch(() => undefined);
      throw err;
    }

    void writeAudit({
      action: "MEDIA_UPLOAD",
      module: "medias",
      objectType: "media",
      objectId: stored.path,
      result: "OK",
      email: ctx.user.email,
      userId: ctx.user.id,
      ip: clientIp(req),
      data: { filename: file.name, path: stored.path, size, mime, backend: stored.backend },
    });

    return NextResponse.json({ ok: true, path: stored.path, mimeType: mime }, { status: 201 });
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
  if (!mediaPath || !isManagedUploadPath(mediaPath)) {
    return NextResponse.json({ ok: false, error: "Chemin invalide." }, { status: 400 });
  }

  try {
    const count = await prisma.media.count({ where: { path: mediaPath } });
    if (count === 0) {
      return NextResponse.json({ ok: false, error: "Fichier inconnu." }, { status: 404 });
    }
    const existing = await prisma.media.deleteMany({ where: { path: mediaPath } });
    await deletePublicImage(mediaPath);
    void writeAudit({
      action: "MEDIA_DELETE",
      module: "medias",
      objectType: "media",
      objectId: mediaPath,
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