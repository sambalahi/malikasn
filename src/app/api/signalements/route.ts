import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { generateTrackingNumber } from "@/lib/utils";
import { getAdminContext } from "@/lib/admin-context";
import { signalementsScope } from "@/lib/rbac";

const schema = z.object({
  fullName: z.string().min(3),
  phone: z.string().regex(/^\+?[0-9][0-9\s]{7,15}$/),
  email: z.string().email().optional().or(z.literal("").transform(() => undefined)),
  category: z.string().min(1),
  description: z.string().min(10),
  location: z.string().optional().or(z.literal("").transform(() => undefined)),
  photo: z.string().optional().or(z.literal("").transform(() => undefined)),
});

// Limitation simple par IP (en mémoire, par processus).
// Pour une production multi-instance, favoriser un stockage partagé (Redis/DB).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const submissions = new Map<string, number[]>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  const list = (submissions.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= MAX_PER_WINDOW) {
    submissions.set(key, list);
    return true;
  }
  list.push(now);
  submissions.set(key, list);
  return false;
}

async function clientIp(req: Request): Promise<string> {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(req: Request) {
  try {
    if (rateLimited(await clientIp(req))) {
      return NextResponse.json(
        { ok: false, error: "Trop de signalements. Réessayez dans quelques minutes." },
        { status: 429 },
      );
    }

    const body = await req.json();
    const parsed = schema.parse(body);

    const signalement = await prisma.signalement.create({
      data: {
        trackingCode: generateTrackingNumber("SIG"),
        fullName: parsed.fullName,
        phone: parsed.phone,
        email: parsed.email ?? null,
        category: parsed.category,
        description: parsed.description,
        location: parsed.location ?? null,
        photo: parsed.photo ?? null,
        status: "RECU",
      },
    });

    return NextResponse.json(
      { ok: true, trackingCode: signalement.trackingCode, message: "Signalement enregistré." },
      { status: 201 },
    );
  } catch (e) {
    if (e instanceof z.ZodError) {
      return NextResponse.json({ ok: false, error: "Données invalides", issues: e.issues }, { status: 422 });
    }
    // Jamais de faux succès : si la sauvegarde échoue, on le dit.
    return NextResponse.json(
      { ok: false, error: "Le signalement n'a pas pu être enregistré. Réessayez dans quelques instants." },
      { status: 500 },
    );
  }
}

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const code = url.searchParams.get("code");

    // Suivi public par code : accessible sans session.
    // Liste complète : réservée aux services habilités.
    let where: object = code ? { trackingCode: code } : {};
    let scopeForFilter: string[] | null | undefined = undefined;
    if (!code) {
      const ctx = await getAdminContext();
      if (!ctx) {
        return NextResponse.json(
          { ok: false, error: "Accès réservé à l'administration." },
          { status: 401 },
        );
      }
      const scope = signalementsScope({ role: ctx.user.role, service: ctx.user.service });
      scopeForFilter = scope;
      if (scope === null) {
        where = {};
      } else if (scope.length === 0) {
        where = { id: "__aucun_périmètre__" };
      } else {
        where = {};
      }
    }

    const signalements = await prisma.signalement.findMany({
      where,
      orderBy: { createdAt: "desc" },
      take: code ? 1 : 250,
    });

    const scopeToUse = code ? null : scopeForFilter ?? null;

    // En cas de suivi public par code, on ne filtre pas.
    const filtered = code
      ? signalements
      : scopeToUse === null
      ? signalements
      : scopeToUse.length === 0
      ? []
      : signalements.filter((s) => {
          const ncat = s.category
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\\u0300-\\u036f]/g, "");
          return scopeToUse!.some((k) =>
            ncat.includes(
              k
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\\u0300-\\u036f]/g, "")
            )
          );
        });

    return NextResponse.json({ ok: true, data: filtered.slice(0, code ? 1 : 100) });
  } catch {
    return NextResponse.json({ ok: false, error: "Service temporairement indisponible" }, { status: 503 });
  }
}