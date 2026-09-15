import { test } from "node:test";
import assert from "node:assert/strict";

import {
  can,
  moduleAccess,
  demandesScope,
  signalementsScope,
  checkServiceOrgEdit,
  MODULES,
  ACTIONS,
  type OrgNodeView,
} from "../src/lib/rbac";
import {
  createSessionToken,
  verifySessionToken,
} from "../src/lib/session";
import {
  sniffImageMime,
  imageErrorReason,
  MAX_IMAGE_BYTES,
  ACCEPTED_IMAGE_MIMES,
} from "../src/lib/upload";

// ── RBAC : matrice des permissions ──────────────────────
test("RBAC : SUPER_ADMIN a accès à tous les modules et actions", () => {
  const actor = { role: "SUPER_ADMIN", service: null };
  for (const m of Object.values(MODULES)) {
    for (const a of Object.values(ACTIONS)) {
      assert.equal(can(actor, m, a), true, `${m}:${a}`);
    }
  }
  // rôle historique ADMIN aussi
  assert.equal(can({ role: "ADMIN" }, MODULES.USERS, ACTIONS.MANAGE), true);
});

test("RBAC : agent de service accède à ses modules uniquement", () => {
  const etatCivil = { role: "SERVICE_ADMIN", service: "etat-civil" };
  assert.equal(can(etatCivil, MODULES.DEMARCHES, ACTIONS.VIEW), true);
  assert.equal(can(etatCivil, MODULES.ETAT_CIVIL, ACTIONS.VIEW), true);
  // Les médias sont réservés à l'administration + communication.
  assert.equal(can(etatCivil, MODULES.MEDIAS, ACTIONS.CREATE), false);
  assert.equal(can(etatCivil, MODULES.SIGNALEMENTS, ACTIONS.VIEW), false);
  assert.equal(can(etatCivil, MODULES.USERS, ACTIONS.MANAGE), false);
  assert.equal(can(etatCivil, MODULES.AUDIT, ACTIONS.VIEW), false);
  assert.equal(can(etatCivil, MODULES.PARAMETRES, ACTIONS.VIEW), false);

  const comm = { role: "SERVICE_ADMIN", service: "communication" };
  assert.equal(can(comm, MODULES.MEDIAS, ACTIONS.CREATE), true);
  assert.equal(can(comm, MODULES.ORGANIGRAMME, ACTIONS.EDIT), true);
});

test("RBAC : service inconnu ou sans service ne voit rien", () => {
  assert.equal(can({ role: "SERVICE_ADMIN" }, MODULES.DEMARCHES, ACTIONS.VIEW), false);
  assert.equal(can({ role: "SERVICE_ADMIN", service: "inconnu" }, MODULES.DEMARCHES, ACTIONS.VIEW), false);
});

test("RBAC : le rôle historique EDITEUR reste limité à la communication", () => {
  const ed = { role: "EDITEUR" };
  assert.equal(can(ed, MODULES.CONTENUS, ACTIONS.VIEW), true);
  assert.equal(can(ed, MODULES.USERS, ACTIONS.MANAGE), false);
  assert.equal(can(ed, MODULES.DEMARCHES, ACTIONS.VIEW), false);
});

test("RBAC : moduleAccess liste exactement les modules accessibles", () => {
  const superModules = moduleAccess({ role: "SUPER_ADMIN" });
  assert.equal(superModules.includes(MODULES.USERS), true);
  assert.equal(superModules.includes(MODULES.AUDIT), true);

  const voirie = moduleAccess({ role: "SERVICE_ADMIN", service: "voirie" });
  assert.equal(voirie.includes(MODULES.SIGNALEMENTS), true);
  assert.equal(voirie.includes(MODULES.DEMARCHES), true); // dossiers regroupés
  assert.equal(voirie.includes(MODULES.USERS), false);

  assert.deepEqual(moduleAccess({ role: "EDITEUR" }), [MODULES.CONTENUS, MODULES.COMMUNICATION, MODULES.DOCUMENTS, MODULES.PROJETS]);
});

// ── RBAC : isolation des données (périmètres) ───────────
test("RBAC : périmètre des demandes par service", () => {
  assert.equal(demandesScope({ role: "SUPER_ADMIN" }), null); // tout
  assert.deepEqual(demandesScope({ role: "SERVICE_ADMIN", service: "etat-civil" }), ["etat-civil"]);
  assert.deepEqual(demandesScope({ role: "SERVICE_ADMIN", service: "urbanisme" }), ["urbanisme", "bornage"]);
  assert.deepEqual(demandesScope({ role: "SERVICE_ADMIN", service: "voirie" }), []); // voirie ne traite pas les demandes en ligne
});

test("RBAC : périmètre des signalements par service", () => {
  assert.equal(signalementsScope({ role: "SUPER_ADMIN" }), null);
  assert.deepEqual(signalementsScope({ role: "SERVICE_ADMIN", service: "voirie" }), [
    "voirie",
    "éclairage",
    "assainissement",
    "nid-de-poule",
    "trottoir",
  ]);
  assert.deepEqual(signalementsScope({ role: "SERVICE_ADMIN", service: "etat-civil" }), []);
});

// ── RBAC : modifications de l'organigramme par un agent ─
const baseNode = (id: string, service?: string): OrgNodeView => ({
  id,
  label: id,
  slug: id,
  service,
  head: { name: "A", title: "Chef", service },
  children: [],
});

test("RBAC : un agent peut modifier la fiche d'un poste de son service", () => {
  const before: OrgNodeView = {
    ...baseNode("root"),
    children: [baseNode("ec", "etat-civil")],
  };
  const after: OrgNodeView = {
    ...baseNode("root"),
    children: [{ ...baseNode("ec", "etat-civil"), head: { name: "A", title: "Chef", service: "etat-civil", photo: "/uploads/x.jpg" } }],
  };
  assert.equal(checkServiceOrgEdit(before, after, "etat-civil", "SERVICE_ADMIN"), null);
});

test("RBAC : un agent ne peut pas modifier l'intitulé ou l'arborescence", () => {
  const before: OrgNodeView = {
    ...baseNode("root"),
    children: [baseNode("ec", "etat-civil")],
  };
  const labelAfter: OrgNodeView = {
    ...baseNode("root"),
    children: [{ ...baseNode("ec", "etat-civil"), label: "Modifié" }],
  };
  assert.notEqual(checkServiceOrgEdit(before, labelAfter, "etat-civil", "SERVICE_ADMIN"), null);

  const addAfter: OrgNodeView = {
    ...baseNode("root"),
    children: [baseNode("ec", "etat-civil"), baseNode("nouveau", "etat-civil")],
  };
  assert.notEqual(checkServiceOrgEdit(before, addAfter, "etat-civil", "SERVICE_ADMIN"), null);

  const deleteAfter: OrgNodeView = { ...baseNode("root"), children: [] };
  assert.notEqual(checkServiceOrgEdit(before, deleteAfter, "etat-civil", "SERVICE_ADMIN"), null);
});

test("RBAC : un agent ne peut pas toucher aux postes d'un autre service", () => {
  const before: OrgNodeView = {
    ...baseNode("root"),
    children: [baseNode("ec", "etat-civil"), baseNode("urb", "urbanisme")],
  };
  const after: OrgNodeView = {
    ...baseNode("root"),
    children: [
      baseNode("ec", "etat-civil"),
      { ...baseNode("urb", "urbanisme"), head: { name: "A", title: "Chef", service: "urbanisme", photo: "/uploads/y.jpg" } },
    ],
  };
  assert.notEqual(checkServiceOrgEdit(before, after, "etat-civil", "SERVICE_ADMIN"), null);
});

// ── Session HMAC ────────────────────────────────────────
test("session : création et vérification d'un jeton signé", async () => {
  const token = await createSessionToken(
    { email: "agent@malika.sn", name: "Agent", role: "SERVICE_ADMIN", service: "etat-civil", isSuper: false },
    300
  );
  const id = await verifySessionToken(token);
  assert.equal(id?.email, "agent@malika.sn");
  assert.equal(id?.role, "SERVICE_ADMIN");
  assert.equal(id?.service, "etat-civil");
  assert.equal(id?.isSuper, false);
});

test("session : jeton falsifié refusé", async () => {
  const token = await createSessionToken({ email: "a@b.c", name: "A", role: "SUPER_ADMIN" });
  const bad = token.slice(0, -4) + "AAAA";
  assert.equal(await verifySessionToken(bad), null);
  assert.equal(await verifySessionToken("garbage"), null);
});

test("session : jeton expiré refusé", async () => {
  const token = await createSessionToken({ email: "a@b.c", name: "A", role: "SUPER_ADMIN" }, 0);
  assert.equal(await verifySessionToken(token), null);
});

// ── Upload : validation des images ──────────────────────
function bytesOf(...vals: number[]): Uint8Array {
  return new Uint8Array(vals);
}

test("upload : détection JPG/PNG/WEBP et rejet des faux fichiers", () => {
  assert.equal(sniffImageMime(bytesOf(0xff, 0xd8, 0xff, 0xe0)), "image/jpeg");
  assert.equal(sniffImageMime(bytesOf(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)), "image/png");
  assert.equal(
    sniffImageMime(bytesOf(0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50)),
    "image/webp"
  );
  assert.equal(sniffImageMime(bytesOf(0x50, 0x4b, 0x03, 0x04)), null);
  assert.equal(sniffImageMime(bytesOf(0x89, 0x50, 0x4e, 0x47)), null);
});

test("upload : limite de taille et formats acceptés", () => {
  assert.equal(imageErrorReason(100, "image/png"), null);
  assert.equal(
    imageErrorReason(MAX_IMAGE_BYTES + 1, "image/png"),
    "Image trop volumineuse (maximum 5 Mo)."
  );
  // Un fichier .txt renommé en .png est refusé car le type réel n'est pas une image
  assert.equal(imageErrorReason(100, null), "Format non autorisé. Utilisez une image JPG, PNG ou WEBP.");
  assert.deepEqual(ACCEPTED_IMAGE_MIMES, ["image/jpeg", "image/png", "image/webp"]);
});