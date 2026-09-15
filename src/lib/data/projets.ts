// =====================================================
// PROJETS MUNICIPAUX — COMMUNE DE MALIKA
// -----------------------------------------------------
// Budgets indicatifs : fourchettes prévisionnelles, à
// consolider par la municipalité lors de la publication
// officielle des financements.
// =====================================================

export interface Projet {
  id: string;
  slug: string;
  title: string;
  status: "PLANIFIÉ" | "EN COURS" | "ACHEVÉ";
  progress: number;
  category: string;
  location: string;
  budget: string;
  description: string;
  timeline: string;
  partners: string[];
  supervisor: string;
  image?: string;
}

export const projets: Projet[] = [
  {
    id: "travaux-voirie-2026",
    slug: "travaux-de-voirie",
    title: "Travaux de voirie et d'entretien des rues",
    status: "EN COURS",
    progress: 45,
    category: "Infrastructures",
    location: "Quartiers de la commune",
    budget: "≈ 120 millions FCFA (estimation)",
    description:
      "Réfection et entretien des axes de la commune pour améliorer la circulation et la sécurité des usagers. Les besoins et priorités sont définis avec les conseils de quartier.",
    timeline: "2026",
    partners: ["Entreprises locales de travaux publics", "Agence de décentralisation de Keur Massar"],
    supervisor: "Service Technique Municipal",
    image: "/images/voirie-urbanisme.jpg",
  },
  {
    id: "assainissement-2026",
    slug: "programme-assainissement",
    title: "Programme d'assainissement des quartiers",
    status: "EN COURS",
    progress: 30,
    category: "Environnement",
    location: "Ensemble des quartiers",
    budget: "≈ 80 millions FCFA (estimation)",
    description:
      "Opérations d'assainissement, de curage et de sensibilisation pour prévenir les inondations et améliorer la salubrité des quartiers.",
    timeline: "2026",
    partners: ["Communauté de Keur Massar", "Associations de quartier"],
    supervisor: "Service Technique Municipal",
    image: "/images/equipe-commune.jpg",
  },
  {
    id: "programme-femmes-2026",
    slug: "programme-appui-femmes",
    title: "Programme d'appui à l'autonomisation des femmes",
    status: "PLANIFIÉ",
    progress: 10,
    category: "Social",
    location: "Commune de Malika",
    budget: "≈ 35 millions FCFA (estimation)",
    description:
      "Dispositif d'accompagnement des femmes : formations, appui à l'entrepreneuriat et renforcement de l'accès aux financements.",
    timeline: "2026-2027",
    partners: ["Partenaires techniques et financiers du Sénégal"],
    supervisor: "Service Social Municipal",
  },
  {
    id: "equipement-sportif-01",
    slug: "rehabilitation-equipements-sportifs",
    title: "Réhabilitation des équipements sportifs",
    status: "PLANIFIÉ",
    progress: 5,
    category: "Jeunesse & Sport",
    location: "Espaces sportifs communaux",
    budget: "≈ 45 millions FCFA (estimation)",
    description:
      "Réhabilitation et entretien des équipements sportifs pour offrir des conditions de pratique adaptées aux jeunes et aux clubs.",
    timeline: "2026-2027",
    partners: ["Comité de redressement sportif de Malika", "Entreprises locales"],
    supervisor: "Service des Sports",
  },
  {
    id: "modernisation-etat-civil",
    slug: "modernisation-etat-civil",
    title: "Modernisation de l'état civil",
    status: "ACHEVÉ",
    progress: 100,
    category: "Services publics",
    location: "Mairie de Malika",
    budget: "≈ 20 millions FCFA (estimation)",
    description:
      "Numérisation du système d'état civil et amélioration de la qualité du service rendu aux usagers, en lien avec les orientations nationales.",
    timeline: "2025-2026",
    partners: ["Ministère de la Décentralisation", "Partenaires techniques internationaux"],
    supervisor: "Secrétariat Général",
  },
];
