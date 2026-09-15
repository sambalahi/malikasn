// =====================================================
// SEED — COMMUINE DE MALIKA
// -----------------------------------------------------
// Remplit la base relationnelle (SQLite en local,
// PostgreSQL en production) avec le contenu du portail.
// Le contenu de référence provient des fichiers de
// données ; il devient ensuite administrable en base
// via le back-office (/admin/contenus et /admin/budget).
// Pré-requis :  npx prisma db push
// Lancement :   npm run prisma:seed
// =====================================================

import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

import { articles } from "../src/lib/data/articles";
import { demarches } from "../src/lib/data/demarches";
import { documents } from "../src/lib/data/documents";
import { events } from "../src/lib/data/events";
import { projets } from "../src/lib/data/projets";
import { services } from "../src/lib/data/services";
import {
  writeCollection,
} from "../src/lib/data/site-store";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seed — Commune de Malika");

  // ── Utilisateur administrateur ──────────────────────
  const initialPassword =
    process.env.ADMIN_INITIAL_PASSWORD && process.env.ADMIN_INITIAL_PASSWORD.length >= 12
      ? process.env.ADMIN_INITIAL_PASSWORD
      : undefined;
  const generatedPassword = initialPassword ?? crypto.randomUUID().slice(0, 12).replace(/-/g, "");
  const passwordHash = await hash(generatedPassword, 10);
  await prisma.user.upsert({
    where: { email: "admin@malika.sn" },
    update: {
      name: "Administratrice / Administrateur",
      passwordHash,
      role: "ADMIN",
      department: "Secrétariat général",
      active: true,
    },
    create: {
      name: "Administratrice / Administrateur",
      email: "admin@malika.sn",
      passwordHash,
      role: "ADMIN",
      department: "Secrétariat général",
    },
  });
  if (initialPassword) {
    console.log("✔ Compte admin prêt (admin@malika.sn) — mot de passe fourni dans ADMIN_INITIAL_PASSWORD");
  } else {
    console.log(
      "🔑 Mot de passe initial du compte admin@malika.sn : " +
        generatedPassword +
        " — rejouez le seed avec ADMIN_INITIAL_PASSWORD pour le fixer.",
    );
  }

  // ── Contenus relationnels (mêmes formes que le back-office) ──
  await writeCollection("articles", articles);
  console.log(`✔ ${articles.length} actualités`);

  await writeCollection("events", events);
  console.log(`✔ ${events.length} événements`);

  await writeCollection("projets", projets);
  console.log(`✔ ${projets.length} projets`);

  await writeCollection("documents", documents);
  console.log(`✔ ${documents.length} documents`);

  await writeCollection("services", services);
  console.log(`✔ ${services.length} services`);

  await writeCollection("demarches", demarches);
  console.log(`✔ ${demarches.length} démarches`);

  // ── Budget : volontairement vide.
  // Les chiffres financiers ne sont jamais inventés : ils sont
  // saisis par la municipalité dans /admin/budget avant
  // d'apparaître sur la page publique /transparence/budget.
  await writeCollection("budget", []);
  console.log("✔ Budget communal : vide (à renseigner par la municipalité dans l'administration)");

  console.log("✅ Seed terminé.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });