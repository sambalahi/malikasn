import { NextResponse } from "next/server";
import { compare } from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { writeAudit } from "@/lib/audit";
import { SESSION_COOKIE, SESSION_MAX_AGE_SECONDS, createSessionToken } from "@/lib/session";

// Limitation simple des tentatives de connexion (par processus).
// Pour une production multi-instance, favoriser un stockage partagé (Redis/DB).
const FAILURE_WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 10;
const failures = new Map<string, { count: number; firstAt: number }>();

function tooManyFailures(key: string): boolean {
  const f = failures.get(key);
  if (!f) return false;
  if (Date.now() - f.firstAt > FAILURE_WINDOW_MS) {
    failures.delete(key);
    return false;
  }
  return f.count >= MAX_FAILURES;
}

function recordFailure(key: string) {
  const f = failures.get(key) ?? { count: 0, firstAt: Date.now() };
  if (Date.now() - f.firstAt > FAILURE_WINDOW_MS) {
    f.count = 0;
    f.firstAt = Date.now();
  }
  f.count += 1;
  failures.set(key, f);
}

async function clientIp(req: Request): Promise<string> {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  const real = req.headers.get("x-real-ip");
  if (real) return real;
  return "unknown";
}

export async function POST(req: Request) {
  try {
    const ip = await clientIp(req);
    const rateKey = `ip:${ip}`;

    if (tooManyFailures(rateKey)) {
      return NextResponse.json(
        { error: "Trop de tentatives. Réessayez plus tard." },
        { status: 429 },
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
    }

    const email = String((body as Record<string, unknown>)?.email ?? "")
      .trim()
      .toLowerCase();
    const password = String((body as Record<string, unknown>)?.password ?? "");

    if (!email || !password) {
      return NextResponse.json({ error: "Identifiants requis." }, { status: 400 });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !user.active || !(await compare(password, user.passwordHash))) {
      recordFailure(`login:${email}`);
      recordFailure(rateKey);
      return NextResponse.json({ error: "Identifiants incorrects." }, { status: 401 });
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    const isSuper = ["SUPER_ADMIN", "ADMIN"].includes(user.role);
    const token = await createSessionToken({
      email: user.email,
      name: user.name,
      role: user.role,
      firstName: user.firstName ?? undefined,
      lastName: user.lastName ?? undefined,
      service: user.service ?? null,
      isSuper,
    });

    const res = NextResponse.json({
      ok: true,
      name: user.name,
      email: user.email,
      role: user.role,
      service: user.service ?? null,
      isSuper,
    });

    void writeAudit({
      action: "LOGIN",
      module: "auth",
      result: "OK",
      email: user.email,
      userId: user.id,
      ip,
      data: { role: user.role },
    });

    // Cookie toujours sécurisé en production ; en dev on suit le proto pour localhost.
    const proto = req.headers.get("x-forwarded-proto");
    const secureInProd = process.env.NODE_ENV === "production";
    const secure = secureInProd
      ? proto
        ? proto.split(",")[0].trim().toLowerCase() === "https"
        : true
      : proto
        ? proto.split(",")[0].trim().toLowerCase() === "https"
        : false;

    res.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure,
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_MAX_AGE_SECONDS,
    });
    return res;
  } catch (err) {
    console.error("[LOGIN_ERROR]", err);
    return NextResponse.json(
      { error: "Service temporairement indisponible." },
      { status: 500 },
    );
  }
}