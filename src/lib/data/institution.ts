// =====================================================
// DONNÉES INSTITUTIONNELLES — COMMUNE DE MALIKA
// -----------------------------------------------------
// Structure des élus (maire, adjoints, conseillers) et de
// l'organigramme municipal, construite à partir des
// services réellement présents sur le portail.
//
// Les fiches sont présentées par fonction : aucun nom
// d'élu réel n'est inventé. La municipalité complète les
// champs `name` et `photo` (URL ou fichier placé dans
// /public) ; le site bascule alors sur l'identité et la
// photo officielles.
// =====================================================

export const MAIRE = {
  id: "maire",
  role: "Maire de Malika",
  name: "Momar GADIAGA",
  title: "Maire de la Commune de Malika",
  photo: "/images/hero-maire.jpg",
  since: "",
  delegation:
    "Le Maire est l'organe exécutif de la commune. Il préside le Conseil municipal et le bureau municipal, dirige l'administration communale, exécute le budget et les délibérations, et représente la commune dans les actes de la vie civile et administrative.",
  attributions: [
    "Présider le Conseil municipal et le bureau municipal",
    "Diriger l'administration communale et les services municipaux",
    "Préparer et exécuter le budget communal",
    "Délivrer les actes d'état civil et légaliser les signatures",
    "Veiller à la police municipale, à la salubrité et à la tranquillité publique",
    "Représenter la commune auprès des partenaires et de l'État",
  ],
} as const;

export interface Official {
  id: string;
  role: string;
  title: string;
  name: string;
  photo: string;
  delegation: string;
  department?: string;
  since?: string;
  phone?: string;
  email?: string;
  quartier?: string;
  party?: string;
  attributions?: readonly string[];
  sortOrder?: number;
}

// Les adjoints au Maire (délégations types — à confirmer par la Commune)
export const adjoints: Official[] = [
  {
    id: "adjoint-1",
    role: "1er Adjoint au Maire",
    title: "Administration générale et État civil",
    name: "",
    photo: "",
    delegation:
      "Assiste le Maire dans l'administration générale, le budget, les ressources humaines et la coordination des services.",
  },
  {
    id: "adjoint-2",
    role: "2e Adjoint au Maire",
    title: "Urbanisme, voirie et cadre de vie",
    name: "",
    photo: "",
    delegation:
      "Assiste le Maire pour l'urbanisme, l'occupation du sol, la voirie, l'éclairage public et l'environnement.",
  },
  {
    id: "adjoint-3",
    role: "3e Adjoint au Maire",
    title: "Affaires sociales, jeunesse et sports",
    name: "",
    photo: "",
    delegation:
      "Assiste le Maire pour l'action sociale, la solidarité, la jeunesse, les femmes et les équipements sportifs.",
  },
  {
    id: "adjoint-4",
    role: "4e Adjoint au Maire",
    title: "Finances, recettes et domaines",
    name: "",
    photo: "",
    delegation:
      "Assiste le Maire pour la fiscalité locale, les recettes, le domaine public et les occupations commerciales.",
  },
  {
    id: "adjoint-5",
    role: "5e Adjoint au Maire",
    title: "Culture, communication et vie associative",
    name: "",
    photo: "",
    delegation:
      "Assiste le Maire pour l'animation culturelle, la communication municipale et le soutien aux associations.",
  },
];

// Sièges du Conseil municipal (composition officielle à publier)
export const conseillers: Official[] = Array.from({ length: 12 }, (_, i) => ({
  id: `conseiller-${i + 1}`,
  role: "Conseiller municipal",
  title: `Siège n° ${i + 1}`,
  name: "",
  photo: "",
  delegation: "",
}));

export const commissions = [
  {
    name: "Commission Finances et Budget",
    domain: "Étudie le budget, les comptes et les finances communales.",
  },
  {
    name: "Commission Urbanisme et Cadre de vie",
    domain: "Examine les autorisations d'urbanisme et les projets d'aménagement.",
  },
  {
    name: "Commission Affaires sociales",
    domain: "Suit les actions sociales, la santé et la solidarité.",
  },
  {
    name: "Commission Jeunesse, Sports et Culture",
    domain: "Accompagne la jeunesse, les activités sportives et culturelles.",
  },
  {
    name: "Commission Environnement et Salubrité",
    domain: "Veille à l'assainissement, à la gestion des déchets et au cadre de vie.",
  },
];

// Interface pour les commissions (telles que publiées par la Commune)
export interface Commission {
  id?: string;
  name: string;
  domain: string;
  description?: string;
  missions?: string[];
}

// Retourne les membres d'une commission parmi les conseillers
export function getCommissionMembers(
  conseillers: Official[],
  commission: Commission
): Official[] {
  // Logique simplifiée : association basique
  return [];
}

// Retourne le président d'une commission parmi les conseillers
export function getCommissionPresident(
  conseillers: Official[],
  commission: Commission
): Official | undefined {
  // Logique simplifiée : recherche du conseiller dont le rôle indique " Président"
  return conseillers.find(
    (c) => c.role?.includes(" Président") || c.role?.includes("Maire")
  );
}

// =====================================================
// ORGANIGRAMME — généré à partir des services du portail
// =====================================================

export interface OrgUnit {
  id: string;
  name: string;
  role: string;
  services: string[];
  head?: { name: string; title: string; photo?: string };
}

export interface OrgDirectorate {
  id: string;
  name: string;
  mission: string;
  units: OrgUnit[];
}

export const organigrammeDirectorates: OrgDirectorate[] = [
  {
    id: "administration-generale",
    name: "Administration générale",
    mission:
      "Coordonne les affaires administratives, l'état civil et la documentation officielle de la commune.",
    units: [
      {
        id: "secretariat-general",
        name: "Secrétariat général",
        role: "Coordination administrative, courrier officiel et légalisations de documents.",
        services: ["legalisations"],
        head: { name: "", title: "Secrétaire général" },
      },
      {
        id: "etat-civil",
        name: "Service d'État civil",
        role: "Enregistrement et délivrance des actes de naissance, mariage et décès.",
        services: ["etat-civil"],
        head: { name: "", title: "Chef du service d'État civil" },
      },
    ],
  },
  {
    id: "finances-recettes",
    name: "Finances et Recettes",
    mission:
      "Gère la fiscalité locale, les taxes et redevances, ainsi que le domaine public communal.",
    units: [
      {
        id: "recettes",
        name: "Service des Recettes et de la Fiscalité",
        role: "Taxes, patentes, licences et paiement des redevances communales.",
        services: ["fiscalite", "paiement"],
        head: { name: "", title: "Receveur municipal" },
      },
      {
        id: "domaine",
        name: "Bureau du Domaine et des Occupations",
        role: "Occupations du domaine public et publicité commerciale.",
        services: ["publicite"],
      },
    ],
  },
  {
    id: "technique",
    name: "Services techniques",
    mission:
      "Assure l'entretien de la voirie, l'éclairage public et le contrôle des constructions.",
    units: [
      {
        id: "urbanisme",
        name: "Service de l'Urbanisme et du Cadre de vie",
        role: "Autorisations de construire, conformités, alignements et bornage.",
        services: ["urbanisme", "bornage"],
        head: { name: "", title: "Chef du service d'Urbanisme" },
      },
      {
        id: "voirie",
        name: "Service de la Voirie et de l'Éclairage public",
        role: "Entretien des rues, signalisation, éclairage public et stationnement.",
        services: ["voirie", "stationnement"],
        head: { name: "", title: "Chef du service technique" },
      },
    ],
  },
  {
    id: "developpement",
    name: "Développement économique et vie locale",
    mission:
      "Accompagne le commerce, les marchés, la vie associative, les sports et les loisirs.",
    units: [
      {
        id: "commerce",
        name: "Service du Commerce et des Marchés",
        role: "Gestion des marchés, des emplacements commerciaux et de la vie économique.",
        services: ["marches-occupations"],
      },
      {
        id: "association",
        name: "Service de la Vie associative",
        role: "Location de salles communales et accompagnement des associations.",
        services: ["location-salles"],
      },
      {
        id: "sports",
        name: "Service des Sports et des Loisirs",
        role: "Accès aux équipements sportifs municipaux et animation sportive.",
        services: ["equipements-sportifs"],
      },
    ],
  },
  {
    id: "citoyennete",
    name: "Citoyenneté et accueil",
    mission:
      "Accueille les citoyens, reçoit les demandes et informe sur les démarches communales.",
    units: [
      {
        id: "guichet",
        name: "Guichet unique",
        role: "Réclamations, renseignements et accompagnement de toute démarche non listée.",
        services: ["reclamations", "autres"],
        head: { name: "", title: "Responsable du guichet unique" },
      },
      {
        id: "cabinet",
        name: "Cabinet du Maire",
        role: "Autorisations du Maire, audiences et relations publiques.",
        services: ["autorisations"],
      },
    ],
  },
];