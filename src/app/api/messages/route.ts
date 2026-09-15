import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  name: z.string().trim().min(3, "Indiquez votre nom.").max(120),
  email: z.string().trim().email("Adresse email invalide.").max(200),
  topic: z.string().trim().min(1).max(80),
  message: z.string().trim().min(10, "Votre message est trop court.").max(3000),
  // Champ piège anti-spam : un robot le remplit, un humain ne le voit pas.
  // On l'autorise volontairement pour ne pas rejeter la requête : si une
  // valeur est présente, on simule un succès sans rien enregistrer.
  website: z.string().optional().default(""),
});

// Limitation simple par IP / contenu (en mémoire, par processus).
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
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
    }

    if (rateLimited(await clientIp(req))) {
      return NextResponse.json(
        { error: "Trop de messages. Réessayez dans quelques minutes." },
        { status: 429 },
      );
    }

    const parsed = schema.parse(body);

    // Honeypot rempli => on simule un succès pour ne pas dresser les robots,
    // mais on n'enregistre rien.
    if (parsed.website) {
      return NextResponse.json({ ok: true }, { status: 201 });
    }

    await prisma.message.create({
      data: {
        name: parsed.name,
        email: parsed.email,
        topic: parsed.topic,
        content: parsed.message,
      },
    });

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (e) {
    if (e instanceof z.ZodError) {
      return NextResponse.json(
        { error: e.issues[0]?.message ?? "Données invalides." },
        { status: 422 },
      );
    }
    return NextResponse.json(
      { error: "Le service de messagerie est momentanément indisponible. Réessayez." },
      { status: 503 },
    );
  }
}