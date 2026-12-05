import { NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import { randomUUID } from "crypto";
import path from "path";
import {
  ACCEPTED_IMAGE_MIMES,
  MAX_IMAGE_BYTES,
  sniffImageMime,
  extFromMime,
  imageErrorReason,
} from "@/lib/upload";

const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

export async function POST(req: Request) {
  try {
    let form: FormData;
    try {
      form = await req.formData();
    } catch {
      return NextResponse.json({ ok: false, error: "Requête invalide." }, { status: 400 });
    }

    const file = form.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ ok: false, error: "Aucune photo fournie." }, { status: 400 });
    }

    const size = file.size;
    const bytes = new Uint8Array(await file.arrayBuffer());
    const mime = sniffImageMime(bytes);
    const reason = imageErrorReason(size, mime);
    if (reason) {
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
    await writeFile(uploadPath, Buffer.from(bytes));

    return NextResponse.json(
      { ok: true, path: `/uploads/${filename}`, mimeType: mime },
      { status: 201 },
    );
  } catch {
    return NextResponse.json({ ok: false, error: "L'upload de la photo a échoué." }, { status: 500 });
  }
}