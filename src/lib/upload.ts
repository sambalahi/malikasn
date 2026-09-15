// =====================================================
// UPLOAD — VALIDATION DES IMAGES
// -----------------------------------------------------
// On ne se fie JAMAIS à l'extension : le type réel est
// vérifié sur les octets (magic numbers). Seuls JPG,
// PNG et WEBP sont acceptés, dans une limite de taille.
// =====================================================

export const ACCEPTED_IMAGE_MIMES = ["image/jpeg", "image/png", "image/webp"] as const;
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 Mo

export type AcceptedImageMime = (typeof ACCEPTED_IMAGE_MIMES)[number];

const JP = [0xff, 0xd8, 0xff];
const PNG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const RIFF = [0x52, 0x49, 0x46, 0x46]; // "RIFF"
const WEBP_TAG = [0x57, 0x45, 0x42, 0x50]; // "WEBP"

function startsWith(buf: Uint8Array, magic: number[], offset = 0): boolean {
  if (buf.length < offset + magic.length) return false;
  for (let i = 0; i < magic.length; i++) {
    if (buf[offset + i] !== magic[i]) return false;
  }
  return true;
}

/** Détecte le type réel d'une image à partir de ses premiers octets. */
export function sniffImageMime(buf: Uint8Array): AcceptedImageMime | null {
  if (startsWith(buf, JP)) return "image/jpeg";
  if (startsWith(buf, PNG)) return "image/png";
  // WEBP : "RIFF" (4) + taille (4) + "WEBP" à l'offset 8
  if (buf.length >= 12 && startsWith(buf, RIFF) && startsWith(buf, WEBP_TAG, 8)) {
    return "image/webp";
  }
  return null;
}

export function extFromMime(mime: AcceptedImageMime): string {
  if (mime === "image/jpeg") return ".jpg";
  if (mime === "image/png") return ".png";
  return ".webp";
}

export function imageErrorReason(size: number, sniffed: AcceptedImageMime | null): string | null {
  if (size > MAX_IMAGE_BYTES) {
    return "Image trop volumineuse (maximum 5 Mo).";
  }
  if (!sniffed) {
    return "Format non autorisé. Utilisez une image JPG, PNG ou WEBP.";
  }
  return null;
}