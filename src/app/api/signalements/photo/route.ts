import { NextResponse } from "next/server";
import {
  ACCEPTED_IMAGE_MIMES,
  sniffImageMime,
  imageErrorReason,
} from "@/lib/upload";
import { storePublicImage } from "@/lib/storage";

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

    const stored = await storePublicImage(bytes, mime);
    return NextResponse.json(
      { ok: true, path: stored.path, mimeType: mime },
      { status: 201 },
    );
  } catch {
    return NextResponse.json({ ok: false, error: "L'upload de la photo a échoué." }, { status: 500 });
  }
}