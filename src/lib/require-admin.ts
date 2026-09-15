import { cookies } from "next/headers";
import { SESSION_COOKIE, verifySessionToken, type AdminIdentity } from "@/lib/session";

// Vérifie la session d'administration côté serveur (API routes).
// Retourne l'identité si le cookie signé est présent et valide, sinon null.
export async function getAdminIdentity(): Promise<AdminIdentity | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export async function requireAdmin(): Promise<AdminIdentity | null> {
  return getAdminIdentity();
}