// =====================================================
// DOCUMENTS OFFICIELS — COMMUNE DE MALIKA
// =====================================================

export interface DocumentItem {
  id: string;
  title: string;
  category: string;
  year: string;
  date: string;
  description: string;
  size: number;
  fileSize: string;
  format: "PDF" | "DOC" | "XLS" | "ODT";
  downloadUrl: string;
  image?: string;
}

export const documentCategories = [
  "Budget",
  "Délibérations",
  "Arrêtés",
  "Décisions",
  "Rapports",
  "Marchés publics",
  "Projets",
  "Documents officiels",
  "Données ouvertes",
];

export const documents: DocumentItem[] = [
  {
    id: "BP-2026",
    title: "Budget primitif 2026",
    category: "Budget",
    year: "2026",
    date: "2026-01-15",
    description:
      "Budget primitif de la commune de Malika pour l'exercice 2026, tel qu'adopté par le Conseil municipal.",
    size: 1840,
    fileSize: "1,8 Mo",
    format: "PDF",
    downloadUrl: "#",
  },
  {
    id: "CA-2025",
    title: "Compte administratif 2025",
    category: "Budget",
    year: "2025",
    date: "2026-05-20",
    description:
      "Compte administratif relatif à l'exécution du budget de l'exercice 2025.",
    size: 2105,
    fileSize: "2,1 Mo",
    format: "PDF",
    downloadUrl: "#",
  },
  {
    id: "DEL-007-2026",
    title: "Délibération n°007/2026 — Budget primitif",
    category: "Délibérations",
    year: "2026",
    date: "2026-01-15",
    description:
      "Délibération portant adoption du budget primitif de la commune pour l'exercice 2026.",
    size: 640,
    fileSize: "640 Ko",
    format: "PDF",
    downloadUrl: "#",
  },
  {
    id: "DEL-012-2025",
    title: "Délibération n°012/2025 — Taux des taxes locales",
    category: "Délibérations",
    year: "2025",
    date: "2025-12-18",
    description:
      "Délibération relative aux taux et modalités de perception des taxes communales.",
    size: 380,
    fileSize: "380 Ko",
    format: "PDF",
    downloadUrl: "#",
  },
  {
    id: "ARR-2026-014",
    title: "Arrêté n°014/2026 — Circulation et stationnement",
    category: "Arrêtés",
    year: "2026",
    date: "2026-03-02",
    description:
      "Arrêté du maire réglementant temporairement la circulation et le stationnement lors des travaux de voirie.",
    size: 250,
    fileSize: "250 Ko",
    format: "PDF",
    downloadUrl: "#",
  },
  {
    id: "RAP-2025",
    title: "Rapport d'activités 2025",
    category: "Rapports",
    year: "2025",
    date: "2026-02-10",
    description:
      "Rapport annuel d'activités de la municipalité : budgets, projets, services, réalisations.",
    size: 5400,
    fileSize: "5,4 Mo",
    format: "PDF",
    downloadUrl: "#",
  },
  {
    id: "DMO-2025-03",
    title: "Banque de données des marchés passés 2025",
    category: "Données ouvertes",
    year: "2025",
    date: "2026-01-30",
    description:
      "Données relatives aux marchés publics passés par la commune au cours de l'année 2025.",
    size: 265,
    fileSize: "265 Ko",
    format: "XLS",
    downloadUrl: "#",
  },
  {
    id: "RAP-commission-2025",
    title: "Rapport de la commission des marchés 2025",
    category: "Marchés publics",
    year: "2025",
    date: "2026-01-05",
    description:
      "Compte-rendu des procédures de passation des marchés conduites en 2025.",
    size: 980,
    fileSize: "980 Ko",
    format: "PDF",
    downloadUrl: "#",
  },
];