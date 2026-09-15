import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import {
  SESSION_COOKIE,
  verifySessionToken,
  type AdminIdentity,
} from "@/lib/session";
import {
  can,
  isSuperActor,
  moduleAccess,
  type ModuleKey,
  type ActionKey,
} from "@/lib/rbac";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  service?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  department?: string | null;
}

export interface AdminContext {
  identity: AdminIdentity;
  user: AdminUser;
  modules: ModuleKey[];
  isSuper: boolean;
  can: (module: ModuleKey, action?: ActionKey) => boolean;
}

/** Charge l'acteur administrateur à partir de la session signée, en
 *  vérifiant EN BASE l'existence, le rôle, le service et l'activation. */
export async function getAdminContext(): Promise<AdminContext | null> {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const identity = await verifySessionToken(token);
  if (!identity) return null;
  const user = await prisma.user.findUnique({ where: { email: identity.email } });
  if (!user || !user.active) return null;
  const actor = { role: user.role, service: user.service };
  return {
    identity,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      service: user.service,
      firstName: user.firstName,
      lastName: user.lastName,
      department: user.department,
    },
    modules: moduleAccess(actor),
    isSuper: isSuperActor(actor),
    can: (m, a = "view") => can(actor, m, a),
  };
}

export type GuardResult =
  | { ok: true; ctx: AdminContext }
  | { ok: false; res: NextResponse };

export async function requireCan(
  module: ModuleKey,
  action: ActionKey = "view"
): Promise<GuardResult> {
  const ctx = await getAdminContext();
  if (!ctx) {
    return {
      ok: false,
      res: NextResponse.json(
        { ok: false, error: "Accès réservé à l'administration." },
        { status: 401 }
      ),
    };
  }
  if (!ctx.can(module, action)) {
    return {
      ok: false,
      res: NextResponse.json(
        {
          ok: false,
          error: "Accès refusé : permission insuffisante pour ce module.",
        },
        { status: 403 }
      ),
    };
  }
  return { ok: true, ctx };
}

export async function requireSuper(): Promise<GuardResult> {
  const ctx = await getAdminContext();
  if (!ctx) {
    return {
      ok: false,
      res: NextResponse.json(
        { ok: false, error: "Accès réservé à l'administration." },
        { status: 401 }
      ),
    };
  }
  if (!ctx.isSuper) {
    return {
      ok: false,
      res: NextResponse.json(
        {
          ok: false,
          error: "Accès refusé : cette action est réservée aux administrateurs.",
        },
        { status: 403 }
      ),
    };
  }
  return { ok: true, ctx };
}