import { prisma } from "@/lib/prisma";

export interface AuditInput {
  action: string;
  module?: string;
  objectType?: string;
  objectId?: string;
  result?: string;
  data?: unknown;
  ip?: string;
  email?: string;
  userId?: string;
}

/** Journalise une action d'administration. Ne lève jamais d'erreur :
 *  l'audit ne doit pas bloquer l'action métier. */
export async function writeAudit(input: AuditInput): Promise<void> {
  try {
    let userId = input.userId;
    if (!userId && input.email) {
      const u = await prisma.user.findUnique({
        where: { email: input.email },
        select: { id: true },
      });
      userId = u?.id;
    }
    await prisma.auditLog.create({
      data: {
        action: input.action,
        module: input.module ?? null,
        objectType: input.objectType ?? null,
        objectId: input.objectId ?? null,
        result: input.result ?? "OK",
        ip: input.ip ?? null,
        userId: userId ?? null,
        data: input.data !== undefined ? JSON.stringify(input.data) : null,
      },
    });
  } catch {
    // silencieux : défaillance d'audit non bloquante
  }
}

export function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}