import { mkdir, unlink, writeFile } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";
import { del, put } from "@vercel/blob";
import { extFromMime, type AcceptedImageMime } from "@/lib/upload";

const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

function blobEnabled(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

function isVercelBlobUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      (url.hostname.endsWith(".public.blob.vercel-storage.com") ||
        url.hostname.endsWith(".blob.vercel-storage.com"))
    );
  } catch {
    return false;
  }
}

export function isManagedUploadPath(value: string): boolean {
  if (value.startsWith("/uploads/")) {
    const filename = value.replace(/^\/uploads\//, "");
    return /^[a-zA-Z0-9-]+\.(jpg|png|webp)$/.test(filename);
  }
  return isVercelBlobUrl(value);
}

export type StoredImage = {
  /** Public URL (blob) or site-relative path (/uploads/...) */
  path: string;
  /** Storage backend used */
  backend: "blob" | "local";
};

/**
 * Store an image and return its public path/URL.
 * - When BLOB_READ_WRITE_TOKEN is set (Vercel Blob): uploads to Blob storage (persistent).
 * - Otherwise: writes to public/uploads (local dev fallback).
 */
export async function storePublicImage(
  bytes: Uint8Array,
  mime: AcceptedImageMime,
): Promise<StoredImage> {
  const filename = `${randomUUID()}${extFromMime(mime)}`;

  if (blobEnabled()) {
    const blob = await put(`uploads/${filename}`, Buffer.from(bytes), {
      access: "public",
      contentType: mime,
      addRandomSuffix: false,
    });
    return { path: blob.url, backend: "blob" };
  }

  await mkdir(UPLOADS_DIR, { recursive: true });
  await writeFile(path.join(UPLOADS_DIR, filename), Buffer.from(bytes));
  return { path: `/uploads/${filename}`, backend: "local" };
}

/** Delete a previously stored image (blob URL or legacy /uploads/... path). */
export async function deletePublicImage(storedPath: string): Promise<void> {
  if (!storedPath) return;

  if (isVercelBlobUrl(storedPath)) {
    try {
      await del(storedPath);
    } catch {
      // already gone or not a blob we own: ignore
    }
    return;
  }

  // Legacy local file under public/uploads
  if (!storedPath.startsWith("/uploads/")) return;
  const filename = storedPath.replace(/^\/uploads\//, "");
  if (!/^[a-zA-Z0-9-]+\.(jpg|png|webp)$/.test(filename)) return;
  try {
    await unlink(path.join(UPLOADS_DIR, filename));
  } catch {
    // already absent
  }
}