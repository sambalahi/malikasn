import { NextResponse } from "next/server";
import { hash } from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { requireSuper } from "@/lib/admin-context";
import { writeAudit, clientIp } from "@/lib/audit";
import { SERVICE_CATALOG, type Permission } from "@/lib/rbac";

const ALLOWED_ROLES = ["SUPER_ADMIN", "SERVICE_ADMIN", "EDITEUR"];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const guard = await requireSuper();
  if (!guard.ok) return guard.res;
  const { ctx } = guard;

  const url = new URL(req.url);
  const q = url.searchParams.get("q") ?? "";
  const users = await prisma.user.findMany({
    where: q
      ? {
          OR: [
            { name: { contains: q } },
            { email: { contains: q } },
            { service: { contains: q } },
          ],
        }
      : undefined,
    orderBy: { createdAt: "asc" },
    select: {
      id: true,
      name: true,
      firstName: true,
      lastName: true,
      email: true,
      role: true,
      service: true,
      department: true,
      permissions: true,
      active: true,
      lastLoginAt: true,
      createdAt: true,
    },
  });

  const parsedUsers = users.map((u) => ({
    ...u,
    permissions: u.permissions ? JSON.parse(u.permissions) : undefined,
  }));

  void writeAudit({
    action: "USERS_LIST",
    module: "users",
    result: "OK",
    email: ctx.user.email,
    userId: ctx.user.id,
    ip: clientIp(req),
  });
  return NextResponse.json({ ok: true, data: parsedUsers });
}

export async function POST(req: Request) {
  const guard = await requireSuper();
  if (!guard.ok) return guard.res;
  const { ctx } = guard;

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Requête invalide." }, { status: 400 });
  }

  const email = String(body.email ?? "").trim().toLowerCase();
  const firstName = String(body.firstName ?? "").trim();
  const lastName = String(body.lastName ?? "").trim();
  const role = String(body.role ?? "").trim();
  const service = String(body.service ?? "").trim() || undefined;
  const department = String(body.department ?? "").trim() || undefined;
  const password = String(body.password ?? "");
  const active = body.active !== false;

  let permissions: Permission[] | undefined;
  const permissionsRaw = body.permissions;
  if (Array.isArray(permissionsRaw)) {
    permissions = permissionsRaw.filter(
      (p): p is Permission =>
        !!p && typeof p.module === "string" && Array.isArray(p.actions),
    );
  }

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "Adresse email invalide." }, { status: 422 });
  }
  if (!firstName || !lastName) {
    return NextResponse.json({ ok: false, error: "Le prénom et le nom sont requis." }, { status: 422 });
  }
  if (!ALLOWED_ROLES.includes(role)) {
    return NextResponse.json({ ok: false, error: "Rôle invalide." }, { status: 422 });
  }
  if (role === "SERVICE_ADMIN") {
    if (!service || !SERVICE_CATALOG[service]) {
      return NextResponse.json({ ok: false, error: "Service obligatoire pour un agent de service." }, { status: 422 });
    }
  }
  if (password.length < 10) {
    return NextResponse.json({ ok: false, error: "Mot de passe : 10 caractères minimum." }, { status: 422 });
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json({ ok: false, error: "Un compte existe déjà avec cette adresse." }, { status: 409 });
  }

  const passwordHash = await hash(password, 10);
  const name = `${firstName} ${lastName}`.trim();

  const user = await prisma.user.create({
    data: {
      name,
      email,
      passwordHash,
      role,
      service,
      department,
      permissions: permissions ? JSON.stringify(permissions) : null,
      firstName,
      lastName,
      active,
    },
  });

  void writeAudit({
    action: "USER_CREATE",
    module: "users",
    objectType: "user",
    objectId: user.id,
    result: "OK",
    email: ctx.user.email,
    userId: ctx.user.id,
    ip: clientIp(req),
    data: { email, role, service },
  });

  return NextResponse.json(
    { ok: true, data: { id: user.id, name, email, role, service, active } },
    { status: 201 }
  );
}

export async function PATCH(req: Request) {
  const guard = await requireSuper();
  if (!guard.ok) return guard.res;
  const { ctx } = guard;

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Requête invalide." }, { status: 400 });
  }

  const id = String(body.id ?? "");
  if (!id) return NextResponse.json({ ok: false, error: "Identifiant requis." }, { status: 422 });

  const target = await prisma.user.findUnique({ where: { id } });
  if (!target) {
    return NextResponse.json({ ok: false, error: "Compte introuvable." }, { status: 404 });
  }

  const selectedRole = body.role !== undefined ? String(body.role) : target.role;
  if (!ALLOWED_ROLES.includes(selectedRole)) {
    return NextResponse.json({ ok: false, error: "Rôle invalide." }, { status: 422 });
  }
  if (selectedRole === "SERVICE_ADMIN") {
    const svc = String(body.service ?? target.service ?? "").trim();
    if (!SERVICE_CATALOG[svc]) {
      return NextResponse.json({ ok: false, error: "Service obligatoire pour un agent de service." }, { status: 422 });
    }
  }

  const firstName = body.firstName !== undefined ? String(body.firstName).trim() : target.firstName ?? "";
  const lastName = body.lastName !== undefined ? String(body.lastName).trim() : target.lastName ?? "";
  const service = body.service !== undefined ? String(body.service).trim() || null : target.service;
  const department = body.department !== undefined
    ? String(body.department).trim() || null
    : target.department;
  const active = body.active !== undefined ? Boolean(body.active) : target.active;
  const password = body.password !== undefined ? String(body.password) : "";

  let permissions: Permission[] | undefined;
  if (body.permissions !== undefined) {
    if (Array.isArray(body.permissions)) {
      permissions = body.permissions.filter(
        (p): p is Permission =>
          !!p && typeof p.module === "string" && Array.isArray(p.actions),
      );
    } else {
      permissions = target.permissions ? (JSON.parse(target.permissions) as Permission[]) : undefined;
    }
  } else {
    permissions = target.permissions ? (JSON.parse(target.permissions) as Permission[]) : undefined;
  }

  if (!firstName || !lastName) {
    return NextResponse.json({ ok: false, error: "Le prénom et le nom sont requis." }, { status: 422 });
  }
  if (target.id === ctx.user.id && active === false) {
    return NextResponse.json({ ok: false, error: "Impossible de désactiver votre propre compte." }, { status: 422 });
  }
  if (password && password.length < 10) {
    return NextResponse.json({ ok: false, error: "Mot de passe : 10 caractères minimum." }, { status: 422 });
  }

  const data: Record<string, unknown> = {
    name: `${firstName} ${lastName}`.trim(),
    firstName,
    lastName,
    role: selectedRole,
    service,
    department,
    permissions: permissions ? JSON.stringify(permissions) : undefined,
    active,
  };
  if (password) data.passwordHash = await hash(password, 10);

  const updated = await prisma.user.update({ where: { id }, data });

  void writeAudit({
    action: "USER_UPDATE",
    module: "users",
    objectType: "user",
    objectId: updated.id,
    result: "OK",
    email: ctx.user.email,
    userId: ctx.user.id,
    ip: clientIp(req),
    data: { email: updated.email, role: selectedRole, service, active: updated.active, passwordReset: Boolean(password) },
  });

  return NextResponse.json({ ok: true, data: { id: updated.id, active: updated.active, role: updated.role, service: updated.service } });
}

export async function DELETE(req: Request) {
  const guard = await requireSuper();
  if (!guard.ok) return guard.res;
  const { ctx } = guard;

  const url = new URL(req.url);
  const id = url.searchParams.get("id");
  if (!id) return NextResponse.json({ ok: false, error: "Identifiant requis." }, { status: 422 });

  const target = await prisma.user.findUnique({ where: { id } });
  if (!target) {
    return NextResponse.json({ ok: false, error: "Compte introuvable." }, { status: 404 });
  }
  if (target.id === ctx.user.id) {
    return NextResponse.json({ ok: false, error: "Impossible de désactiver votre propre compte." }, { status: 422 });
  }

  const updated = await prisma.user.update({
    where: { id },
    data: { active: false },
  });

  void writeAudit({
    action: "USER_DEACTIVATE",
    module: "users",
    objectType: "user",
    objectId: id,
    result: "OK",
    email: ctx.user.email,
    userId: ctx.user.id,
    ip: clientIp(req),
    data: { email: updated.email },
  });

  return NextResponse.json({ ok: true, data: { id, active: false } });
}