// =====================================================
// ORGANIGRAMME ADMINISTRATIF — COMMUNE DE MALIKA
// -----------------------------------------------------
// Arbre hiérarchique interactif : Maire → Cabinet →
// Secrétariat → Secrétaire Général → Directions →
// Services → Divisions → Bureaux.
//
// Chaque nœud est administrable depuis le back-office.
// Les champs `visible` et `order` pilotent l'affichage
// et le réordonnancement depuis l'administration.
// =====================================================

export interface OrgHead {
  name: string;
  title: string;
  photo?: string;
  firstName?: string;
  lastName?: string;
  service?: string;
  department?: string;
  active?: boolean;
  email?: string;
  phone?: string;
}

export interface OrgNode {
  id: string;
  label: string;
  slug: string;
  description: string;
  missions: string[];
  head?: OrgHead;
  children: OrgNode[];
  visible: boolean;
  order: number;
}

export const DEFAULT_ORG_TREE: OrgNode = {
  id: "maire",
  label: "Maire",
  slug: "maire",
  description:
    "Le Maire est l'organe exécutif de la commune de Malika. Élu par le Conseil municipal, il préside aux destinées de la collectivité, exécute les décisions du Conseil et représente la commune dans les actes de la vie civile et administrative.",
  missions: [
    "Présider le Conseil municipal et le bureau municipal",
    "Diriger l'administration communale et les services municipaux",
    "Préparer et exécuter le budget communal",
    "Délivrer les actes d'état civil et légaliser les signatures",
    "Veiller à la police municipale, à la salubrité et à la tranquillité publique",
    "Représenter la commune auprès des partenaires et de l'État",
  ],
  head: {
    name: "",
    title: "Maire de la Commune de Malika",
    photo: "/images/hero-maire.jpg",
    service: "communication",
  },
  visible: true,
  order: 0,
  children: [
    {
      id: "cabinet-maire",
      label: "Cabinet du Maire",
      slug: "cabinet-du-maire",
      description:
        "Le Cabinet du Maire assure la coordination politique et administrative, gère les audiences et les relations avec les institutions.",
      missions: [
        "Organiser les audiences et les déplacements officiels du Maire",
        "Instruire les autorisations et les correspondances du Maire",
        "Assurer la liaison avec l'administration centrale et les partenaires",
        "Coordonner les actions de communication institutionnelle",
      ],
      head: { name: "", title: "Chef de Cabinet" },
      visible: true,
      order: 0,
      children: [],
    },
    {
      id: "secretariat-maire",
      label: "Secrétariat du Maire",
      slug: "secretariat-du-maire",
      description:
        "Le Secrétariat du Maire gère l'accueil, le courrier, l'agenda et le suivi administratif des dossiers du Maire.",
      missions: [
        "Gérer le courrier entrant et sortant du Maire",
        "Organiser l'agenda et les rendez-vous du Maire",
        "Assurer l'archivage et le suivi des dossiers administratifs",
        "Préparer les dossiers de séance du Conseil municipal",
      ],
      head: { name: "", title: "Secrétaire du Maire" },
      visible: true,
      order: 1,
      children: [
        {
          id: "secretaire-general",
          label: "Secrétaire Général",
          slug: "secretaire-general",
          description:
            "Le Secrétaire Général coordonne l'ensemble des directions et services de la mairie. Il supervise l'exécution des délibérations et assure le bon fonctionnement de l'administration.",
          missions: [
            "Coordonner l'action de l'ensemble des directions et services",
            "Superviser l'exécution des délibérations du Conseil municipal",
            "Assurer le suivi des programmes d'investissement",
            "Veiller au bon fonctionnement de l'administration communale",
            "Présider les réunions de coordination inter-services",
          ],
          head: { name: "", title: "Secrétaire Général" },
          visible: true,
          order: 0,
          children: [
            {
              id: "admin-generale-finances",
              label: "Administration générale & finances",
              slug: "admin-generale-finances",
              description:
                "Direction chargée de l'administration générale, des finances, du budget, de la comptabilité et du personnel de la commune.",
              missions: [
                "Élaborer et exécuter le budget communal",
                "Gérer la comptabilité et les finances de la commune",
                "Assurer le contrôle de gestion et la traçabilité des dépenses",
                "Gérer les ressources humaines et le personnel municipal",
              ],
              head: { name: "", title: "Directeur de l'Administration et des Finances" },
              visible: true,
              order: 0,
              children: [
                {
                  id: "finances-budget",
                  label: "Finances / Budget",
                  slug: "finances-budget",
                  description:
                    "Service chargé de l'élaboration, de l'exécution et du contrôle du budget communal.",
                  missions: [
                    "Préparer le projet de budget et le compte administratif",
                    "Suivre l'exécution budgétaire et les engagement",
                    "Établir les états financiers périodiques",
                    "Préparer les rapports budgétaires pour le Conseil municipal",
                  ],
                  head: { name: "", title: "Chef du service Finances" },
                  visible: true,
                  order: 0,
                  children: [],
                },
                {
                  id: "comptabilite",
                  label: "Comptabilité",
                  slug: "comptabilite",
                  description:
                    "Service de comptabilité générale et analytique de la commune.",
                  missions: [
                    "Tenir la comptabilité générale et analytique",
                    "Établir les rapports financiers périodiques",
                    "Assurer le rapprochement bancaire et la trésorerie",
                    "Contrôler la régularité des pièces justificatives",
                  ],
                  head: { name: "", title: "Chef du service Comptabilité" },
                  visible: true,
                  order: 1,
                  children: [],
                },
                {
                  id: "recettes-fiscalite",
                  label: "Recettes & Fiscalité locale",
                  slug: "recettes-fiscalite",
                  description:
                    "Service chargé du recouvrement des taxes, patentes, licences et redevances communales.",
                  missions: [
                    "Établir et percevoir les taxes, patentes et licences",
                    "Tenir la comptabilité des recettes et les rôles de taxes",
                    "Accompagner les contribuables dans le paiement",
                    "Suivre les litiges fiscaux et les recouvrements forcés",
                  ],
                  head: { name: "", title: "Receveur municipal" },
                  visible: true,
                  order: 2,
                  children: [],
                },
                {
                  id: "personnel",
                  label: "Personnel",
                  slug: "personnel",
                  description:
                    "Service de gestion des ressources humaines et du personnel municipal.",
                  missions: [
                    "Gérer les dossiers individuels du personnel",
                    "Suivre les avancements, positions et situations administratives",
                    "Organiser la formation continue du personnel",
                    "Gérer les recrutements et les contrats",
                  ],
                  head: { name: "", title: "Chef du service Personnel" },
                  visible: true,
                  order: 3,
                  children: [],
                },
              ],
            },
            {
              id: "planification",
              label: "Planification & compétences transférées",
              slug: "planification-competences",
              description:
                "Direction chargée de la planification stratégique, du développement local et du suivi des compétences transférées par l'État.",
              missions: [
                "Élaborer le plan de développement communal (PDC)",
                "Coordonner les projets d'investissement et d'aménagement",
                "Assurer le suivi des compétences transférées par l'État",
                "Piloter les études et les diagnostics territoriaux",
              ],
              head: { name: "", title: "Directeur de la Planification" },
              visible: true,
              order: 1,
              children: [
                {
                  id: "planification-etudes",
                  label: "Planification & études",
                  slug: "planification-etudes",
                  description:
                    "Service chargé de l'élaboration des plans communaux de développement et des études territoriales.",
                  missions: [
                    "Élaborer le Plan de Développement Communal",
                    "Réaliser les études et diagnostics d'urbanisme",
                    "Suivre les indicateurs de développement local",
                  ],
                  head: { name: "", title: "Chef du service Planification" },
                  visible: true,
                  order: 0,
                  children: [],
                },
                {
                  id: "projets-investissement",
                  label: "Projets & investissements",
                  slug: "projets-investissement",
                  description:
                    "Service de pilotage des projets d'investissement et de suivi des financements.",
                  missions: [
                    "Piloter les projets d'investissement communal",
                    "Assurer le suivi des financements et des partenariats",
                    "Rédiger les rapports d'avancement des projets",
                  ],
                  head: { name: "", title: "Chef du service Projets" },
                  visible: true,
                  order: 1,
                  children: [],
                },
              ],
            },
            {
              id: "services-techniques",
              label: "Services techniques communaux",
              slug: "services-techniques",
              description:
                "Direction chargée de la voirie, de l'éclairage public, de l'urbanisme, des équipements et de l'entretien du patrimoine communal.",
              missions: [
                "Assurer l'entretien de la voirie communale",
                "Gérer l'éclairage public et la signalisation",
                "Instruire les autorisations d'urbanisme et de construire",
                "Suivre les travaux d'équipement et d'aménagement",
              ],
              head: { name: "", title: "Directeur des Services techniques" },
              visible: true,
              order: 2,
              children: [
                {
                  id: "urbanisme-cadre-vie",
                  label: "Urbanisme & cadre de vie",
                  slug: "urbanisme-cadre-vie",
                  description:
                    "Service chargé de l'instruction des autorisations d'urbanisme, du contrôle des constructions et du cadre de vie.",
                  missions: [
                    "Instruire les autorisations de construire et les certificats de conformité",
                    "Délivrer les attestations, alignements et bornages",
                    "Veiller au respect des règles d'urbanisme",
                    "Suivre les occupations irrégulières du sol",
                  ],
                  head: { name: "", title: "Chef du service Urbanisme" },
                  visible: true,
                  order: 0,
                  children: [],
                },
                {
                  id: "voirie-eclairage",
                  label: "Voirie & éclairage public",
                  slug: "voirie-eclairage",
                  description:
                    "Service chargé de l'entretien de la voirie, de l'éclairage public et de la signalisation.",
                  missions: [
                    "Assurer l'entretien et la propreté de la voirie communale",
                    "Superviser l'éclairage public et la signalisation",
                    "Gérer le stationnement et le balisage des travaux",
                    "Suivre les demandes d'installation d'éclairage",
                  ],
                  head: { name: "", title: "Chef du service Voirie" },
                  visible: true,
                  order: 1,
                  children: [],
                },
                {
                  id: "equipements-patrimoine",
                  label: "Équipements & patrimoine",
                  slug: "equipements-patrimoine",
                  description:
                    "Service de gestion et d'entretien du patrimoine immobilier et des équipements communaux.",
                  missions: [
                    "Gérer le patrimoine immobilier de la commune",
                    "Planifier l'entretien des équipements publics",
                    "Suivre les travaux de réhabilitation",
                    "Gérer les affectations des locaux communaux",
                  ],
                  head: { name: "", title: "Chef du service Équipements" },
                  visible: true,
                  order: 2,
                  children: [],
                },
              ],
            },
            {
              id: "etat-civil-dir",
              label: "État civil",
              slug: "etat-civil-direction",
              description:
                "Direction chargée de l'enregistrement, de la conservation et de la délivrance des actes d'état civil.",
              missions: [
                "Enregistrer les naissances, mariages et décès",
                "Délivrer les copies et extraits d'actes d'état civil",
                "Tenir les registres et les mentions marginales",
                "Assurer la conservation des archives d'état civil",
                "Instruire les rectifications et jugements d'état civil",
              ],
              head: { name: "", title: "Directeur de l'État civil" },
              visible: true,
              order: 3,
              children: [
                {
                  id: "enregistrement-actes",
                  label: "Enregistrement des actes",
                  slug: "enregistrement-actes",
                  description:
                    "Service de réception et d'enregistrement des déclarations d'état civil.",
                  missions: [
                    "Enregistrer les déclarations de naissance",
                    "Enregistrer les déclarations de mariage",
                    "Enregistrer les déclarations de décès",
                    "Établir les actes d'état civil correspondants",
                  ],
                  head: { name: "", title: "Chef du service Enregistrement" },
                  visible: true,
                  order: 0,
                  children: [],
                },
                {
                  id: "archives-mentions",
                  label: "Archives & mentions marginales",
                  slug: "archives-mentions",
                  description:
                    "Service de conservation des archives d'état civil et de gestion des mentions marginales.",
                  missions: [
                    "Conserver et valoriser les archives d'état civil",
                    "Inscrire les mentions marginales sur les actes",
                    "Délivrer les copies et extraits d'actes",
                    "Instruire les rectifications et jugements",
                  ],
                  head: { name: "", title: "Chef des Archives" },
                  visible: true,
                  order: 1,
                  children: [],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
};

// =====================================================
// HELPERS
// =====================================================

export function flattenTree(node: OrgNode, parent?: OrgNode): (OrgNode & { parent?: OrgNode; depth: number })[] {
  const depth = parent ? (parent as OrgNode & { depth: number }).depth + 1 : 0;
  const result: (OrgNode & { parent?: OrgNode; depth: number })[] = [{ ...node, parent, depth }];
  for (const child of node.children) {
    result.push(...flattenTree(child, node));
  }
  return result;
}

export function findNode(root: OrgNode, id: string): OrgNode | null {
  if (root.id === id) return root;
  for (const child of root.children) {
    const found = findNode(child, id);
    if (found) return found;
  }
  return null;
}

export function findNodeBySlug(root: OrgNode, slug: string): OrgNode | null {
  if (root.slug === slug) return root;
  for (const child of root.children) {
    const found = findNodeBySlug(child, slug);
    if (found) return found;
  }
  return null;
}

export function getNodePath(root: OrgNode, id: string, path: OrgNode[] = []): OrgNode[] | null {
  if (root.id === id) return [...path, root];
  for (const child of root.children) {
    const found = getNodePath(child, id, [...path, root]);
    if (found) return found;
  }
  return null;
}

export function getPathBySlug(root: OrgNode, slug: string, path: OrgNode[] = []): OrgNode[] | null {
  if (root.slug === slug) return [...path, root];
  for (const child of root.children) {
    const found = getPathBySlug(child, slug, [...path, root]);
    if (found) return found;
  }
  return null;
}

export function countNodes(node: OrgNode): number {
  return 1 + node.children.reduce((sum, child) => sum + countNodes(child), 0);
}

export function getAllSlugs(node: OrgNode): string[] {
  return [node.slug, ...node.children.flatMap(getAllSlugs)];
}
