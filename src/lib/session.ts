// Utilitaire de session admin (HMAC signé avec Web Crypto).
// Compatible Edge runtime (middleware) et Node runtime (API routes).

export const SESSION_COOKIE = "malika_admin_session";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 12; // 12 h

export interface AdminIdentity {
  email: string;
  name: string;
  role: string;
  firstName?: string;
  lastName?: string;
  service?: string | null;
  isSuper?: boolean;
}

interface SessionPayload extends AdminIdentity {
  exp: number;
}

function b64urlEncode(data: Uint8Array | ArrayBuffer): string {
  const bytes = data instanceof Uint8Array ? data : new Uint8Array(data);
  let s = "";
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function b64urlDecode(s: string): Uint8Array {
  const normalized = s.replace(/-/g, "+").replace(/_/g, "/");
  const pad = normalized.length % 4 === 0 ? "" : "=".repeat(4 - (normalized.length % 4));
  const bin = atob(normalized + pad);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

async function getKey(): Promise<CryptoKey> {
  const raw = process.env.ADMIN_SESSION_SECRET;
  if (!raw) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("ADMIN_SESSION_SECRET must be defined in production");
    }
    return crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode("dev-only-insecure-secret-change-me-in-production"),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign", "verify"],
    );
  }
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(raw),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

export async function createSessionToken(
  identity: AdminIdentity,
  maxAgeSeconds = SESSION_MAX_AGE_SECONDS,
): Promise<string> {
  const payload: SessionPayload = {
    ...identity,
    exp: Math.floor(Date.now() / 1000) + maxAgeSeconds,
  };
  const body = b64urlEncode(new TextEncoder().encode(JSON.stringify(payload)));
  const sig = new Uint8Array(
    await crypto.subtle.sign("HMAC", await getKey(), new TextEncoder().encode(body)),
  );
  return `${body}.${b64urlEncode(sig)}`;
}

export async function verifySessionToken(token: string): Promise<AdminIdentity | null> {
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const key = await getKey();
  const valid = await crypto.subtle.verify(
    "HMAC",
    key,
    b64urlDecode(sig) as unknown as ArrayBuffer,
    new TextEncoder().encode(body),
  );
  if (!valid) return null;
  try {
    const payload = JSON.parse(
      new TextDecoder().decode(b64urlDecode(body)),
    ) as SessionPayload;
    if (typeof payload.exp !== "number" || payload.exp * 1000 < Date.now()) return null;
    if (!payload.email || !payload.role) return null;
    return {
      email: payload.email,
      name: payload.name ?? "",
      role: payload.role,
      firstName: payload.firstName,
      lastName: payload.lastName,
      service: payload.service ?? null,
      isSuper: payload.isSuper ?? false,
    };
  } catch {
    return null;
  }
}