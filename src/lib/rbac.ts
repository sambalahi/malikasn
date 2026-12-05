// =====================================================
// RBAC — CONTRÔLE D'ACCÈS PAR RÔLES (MULTI-SERVICES)
// -----------------------------------------------------
// Deux rôles principaux :
//   - SUPER_ADMIN  : accès total sur tous les modules.
//   - SERVICE_ADMIN : accès limité à son service (module(s)
//     autorisé(s) + périmètre de données strict).
// Le rôle "EDITEUR" (historique) conserve un accès
// minimal à la communication.
//
// L'autorisation est TOUJOURS vérifiée côté serveur :
//   - interfaces : on masque les entrées de menu non accessibles ;
//   - API routes : on vérifie la permission + le périmètre.
// =====================================================

export const MODULES = {
  DEMARCHES: "demarches",
  ETAT_CIVIL: "etat_civil",
  URBANISME: "urbanisme",
  VOIRIE: "voirie",
  FINANCES: "finances",
  COMMUNICATION: "communication",
  CONTENUS: "contenus",
  DOCUMENTS: "documents",
  PROJETS: "projets",
  BUDGET: "budget",
  ORGANIGRAMME: "organigramme",
  MEDIAS: "medias",
  USERS: "users",
  AUDIT: "audit",
  PARAMETRES: "parametres",
  SIGNALEMENTS: "signalements",
} as const;

export type ModuleKey = (typeof MODULES)[keyof typeof MODULES];

export const ACTIONS = {
  VIEW: "view",
  CREATE: "create",
  EDIT: "edit",
  DELETE: "delete",
  PROCESS: "process",
  PUBLISH: "publish",
  MANAGE: "manage",
} as const;

export type ActionKey = (typeof ACTIONS)[keyof typeof ACTIONS];

export type Role = "SUPER_ADMIN" | "SERVICE_ADMIN" | "EDITEUR";

/** Rôles historiques/principaux considérés comme « super administrateur ». */
const SUPER_ROLES: ReadonlySet<string> = new Set(["SUPER_ADMIN", "ADMIN"]);

export interface Permission {
  module: ModuleKey;
  actions: ActionKey[];
}

export interface Actor {
  role: string;
  service?: string | null;
  permissions?: Permission[];
}

/** Retourne les permissions personnalisées d’un acteur s’il en a défini. */
function customPermissions(actor: Actor): Map<ModuleKey, Set<ActionKey>> {
  const map = new Map<ModuleKey, Set<ActionKey>>();
  for (const p of actor.permissions ?? []) {
    const actions = map.get(p.module) ?? new Set<ActionKey>();
    for (const a of p.actions) actions.add(a);
    map.set(p.module, actions);
  }
  return map;
}

// -----------------------------------------------------
// Catalogue des services réels de la commune.
// Chaque service définit :
//   - les modules accessibles à ses agents ;
//   - le périmètre de données (serviceSlug des demandes
//     et mots-clés de catégorie des signalements).
// -----------------------------------------------------
export interface ServiceGrant {
  label: string;
  modules: ModuleKey[];
  demandes: string[];
  signalements: string[];
}

export const SERVICE_CATALOG: Record<string, ServiceGrant> = {
  "etat-civil": {
    label: "État civil",
    modules: ["etat_civil", "demarches"],
    demandes: ["etat-civil"],
    signalements: [],
  },
  urbanisme: {
    label: "Urbanisme",
    modules: ["urbanisme", "demarches"],
    demandes: ["urbanisme", "bornage"],
    signalements: ["urbanisme", "construction", "permis"],
  },
  voirie: {
    label: "Voirie & éclairage public",
    modules: ["voirie", "signalements"],
    demandes: ["voirie"],
    signalements: ["voirie", "éclairage", "assainissement", "nid-de-poule", "trottoir"],
  },
  fiscalite: {
    label: "Recettes & fiscalité locale",
    modules: ["finances", "budget", "demarches"],
    demandes: ["fiscalite", "paiement"],
    signalements: [],
  },
  "marches-occupations": {
    label: "Domaine, marchés & occupations",
    modules: ["finances", "demarches"],
    demandes: ["marches-occupations", "paiement"],
    signalements: [],
  },
  legalisations: {
    label: "Légalisations",
    modules: ["etat_civil", "demarches"],
    demandes: ["legalisations"],
    signalements: [],
  },
  autorisations: {
    label: "Autorisations administratives",
    modules: ["urbanisme", "demarches"],
    demandes: ["autorisations"],
    signalements: ["autorisation", "publicité"],
  },
  reclamations: {
    label: "Réclamations",
    modules: ["signalements"],
    demandes: [],
    signalements: ["réclamation", "plainte", "autres"],
  },
  paiement: {
    label: "Paiement de taxes",
    modules: ["finances", "budget", "demarches"],
    demandes: ["paiement"],
    signalements: [],
  },
  bornage: {
    label: "Bornage & alignement",
    modules: ["urbanisme", "demarches"],
    demandes: ["bornage"],
    signalements: ["bornage", "alignement"],
  },
  stationnement: {
    label: "Stationnement",
    modules: ["voirie", "signalements"],
    demandes: [],
    signalements: ["stationnement"],
  },
  "location-salles": {
    label: "Location de salles",
    modules: ["communication", "medias"],
    demandes: ["location-salles"],
    signalements: [],
  },
  "equipements-sportifs": {
    label: "Équipements sportifs",
    modules: ["communication", "medias"],
    demandes: ["equipements-sportifs"],
    signalements: [],
  },
  publicite: {
    label: "Publicité",
    modules: ["communication", "medias"],
    demandes: ["publicite"],
    signalements: [],
  },
  communication: {
    label: "Communication",
    modules: ["communication", "contenus", "medias", "documents", "projets", "organigramme"],
    demandes: [],
    signalements: [],
  },
  autres: {
    label: "Autres services",
    modules: ["signalements"],
    demandes: [],
    signalements: ["autre", "autres"],
  },
};

export const SERVICE_LABELS: Record<string, string> = Object.fromEntries(
  Object.entries(SERVICE_CATALOG).map(([code, g]) => [code, g.label])
);

export const SERVICE_OPTIONS = Object.entries(SERVICE_CATALOG).map(([value, g]) => ({
  value,
  label: g.label,
}));

// -----------------------------------------------------
// Permissions
// -----------------------------------------------------

export function isSuperActor(actor: Pick<Actor, "role">): boolean {
  return SUPER_ROLES.has(actor.role);
}

export function getGrant(actor: Actor): ServiceGrant | undefined {
  if (isSuperActor(actor)) return undefined;
  if (actor.role === "SERVICE_ADMIN" && actor.service) {
    return SERVICE_CATALOG[actor.service];
  }
  return undefined;
}

export function can(actor: Actor, module: ModuleKey, action: ActionKey = "view"): boolean {
  if (isSuperActor(actor)) return true;

  // Permissions personnalisées en priorité
  const custom = customPermissions(actor);
  const customActions = custom.get(module);
  if (customActions && customActions.has(action)) return true;

  if (actor.role === "SERVICE_ADMIN") {
    const grant = getGrant(actor);
    return grant ? grant.modules.includes(module) : false;
  }
  if (actor.role === "EDITEUR") {
    return (
      module === "contenus" ||
      module === "communication" ||
      module === "documents" ||
      module === "projets"
    );
  }
  return false;
}

/** Liste des modules accessibles par l'acteur (utilisée par le menu admin). */
export function moduleAccess(actor: Actor): ModuleKey[] {
  if (isSuperActor(actor)) return Object.values(MODULES);

  const custom = customPermissions(actor);
  const customModules = Array.from(custom.keys());

  if (actor.role === "SERVICE_ADMIN") {
    const grant = getGrant(actor);
    if (!grant) return customModules;
    const extra: ModuleKey[] = [];
    if (grant.modules.includes("demarches") || grant.modules.includes("signalements")) {
      extra.push(MODULES.DEMARCHES, MODULES.SIGNALEMENTS);
    }
    return Array.from(new Set([...grant.modules, ...extra, ...customModules])) as ModuleKey[];
  }
  if (actor.role === "EDITEUR") {
    return Array.from(new Set([...["contenus", "communication", "documents", "projets"], ...customModules])) as ModuleKey[];
  }
  return customModules as ModuleKey[];
}

/** Périmètre des demandes : null = toutes, sinon liste de serviceSlug autorisés. */
export function demandesScope(actor: Actor): string[] | null {
  if (isSuperActor(actor)) return null;
  const grant = getGrant(actor);
  if (!grant) return [];
  return grant.modules.includes("demarches") ? grant.demandes : [];
}

/** Périmètre des signalements : null = tous, sinon mots-clés de catégorie autorisés. */
export function signalementsScope(actor: Actor): string[] | null {
  if (isSuperActor(actor)) return null;
  const grant = getGrant(actor);
  if (!grant) return [];
  return grant.modules.includes("signalements") ? grant.signalements : [];
}

// -----------------------------------------------------
// Vérification des modifications de l'organigramme
// réalisées par un agent de service.
//
// Un SERVICE_ADMIN ne peut modifier que la fiche
// (head : photo, prénom, nom, titre, service…) des
// postes rattachés à SON service. Toute autre
// modification (arborescence, intitulés, autres
// services) est refusée (403).
// -----------------------------------------------------
export type OrgNodeView = {
  id: string;
  service?: string;
  head?: Record<string, unknown> | null;
  children: OrgNodeView[];
  [key: string]: unknown;
};

export function diffOrgEdits(before: OrgNodeView, after: OrgNodeView): { id: string }[] {
  const changed: { id: string }[] = [];
  const visit = (a: OrgNodeView, b: OrgNodeView) => {
    if (JSON.stringify(a) !== JSON.stringify(b)) changed.push({ id: b.id });
    const byId = new Map(a.children.map((c) => [c.id, c]));
    for (const child of b.children) {
      const prev = byId.get(child.id);
      if (prev) visit(prev, child);
    }
  };
  visit(before, after);
  return changed;
}

function indexById(root: OrgNodeView, out: Map<string, OrgNodeView>): void {
  out.set(root.id, root);
  for (const child of root.children) indexById(child, out);
}

/** Service attaché à un noeud : soit déclaré (noeud ou fiche), soit déduit du
 *  slug/id quand il s'agit d'un service du catalogue (le poste du Maire est
 *  rattaché à la communication). */
function nodeService(node: OrgNodeView): string {
  if (typeof node.service === "string" && node.service) return node.service;
  if (typeof node.head?.service === "string" && node.head.service) return node.head.service;
  if (node.slug === "maire" || node.id === "maire") return "communication";
  if (typeof node.slug === "string" && node.slug in SERVICE_CATALOG) return node.slug;
  if (typeof node.id === "string" && node.id in SERVICE_CATALOG) return node.id;
  return "";
}

const HEAD_ALLOWED = new Set([
  "photo",
  "name",
  "firstName",
  "lastName",
  "title",
  "service",
  "department",
  "active",
  "email",
  "phone",
]);

function headless(node: OrgNodeView): string {
  const { head: _head, children: _children, ...rest } = node;
  return JSON.stringify(rest);
}

function allowedServiceEdit(before: OrgNodeView, after: OrgNodeView, service: string): boolean {
  const byIdBefore = new Map<string, OrgNodeView>();
  const byIdAfter = new Map<string, OrgNodeView>();
  indexById(before, byIdBefore);
  indexById(after, byIdAfter);

  const beforeNodes = new Set(byIdBefore.keys());
  const afterNodes = new Set(byIdAfter.keys());
  // Aucun ajout/suppression d'élément : l'arbre doit rester identique.
  if (beforeNodes.size !== afterNodes.size) return false;
  for (const id of beforeNodes) if (!afterNodes.has(id)) return false;

  const childIds = (n: OrgNodeView): string =>
    n.children
      .map((c) => c.id)
      .sort()
      .join(",");

  for (const [id, nodeAfter] of byIdAfter) {
    const nodeBefore = byIdBefore.get(id);
    if (!nodeBefore) return false;
    // Intitulés, slugs, descriptions… : aucun changement autorisé.
    if (headless(nodeBefore) !== headless(nodeAfter)) return false;
    // L'arborescence (listes d'enfants) ne doit pas changer.
    if (childIds(nodeBefore) !== childIds(nodeAfter)) return false;
    const headChanged =
      JSON.stringify(nodeBefore.head ?? null) !== JSON.stringify(nodeAfter.head ?? null);
    if (!headChanged) continue;
    // Seule la fiche (head) des postes de SON service peut évoluer.
    if (nodeService(nodeAfter) !== service) return false;
    const keysBefore = Object.keys(nodeBefore.head ?? {});
    const keysAfter = Object.keys(nodeAfter.head ?? {});
    for (const k of keysBefore) if (!HEAD_ALLOWED.has(k)) return false;
    for (const k of keysAfter) if (!HEAD_ALLOWED.has(k)) return false;
  }
  return true;
}

export function checkServiceOrgEdit(
  before: OrgNodeView,
  after: OrgNodeView,
  service: string,
  role: string
): string | null {
  if (role === "SERVICE_ADMIN" && service) {
    return allowedServiceEdit(before, after, service)
      ? null
      : "Modifications hors de votre service.";
  }
  return null;
}