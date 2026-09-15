// =====================================================
// DÉMARCHES ADMINISTRATIVES — MALIKA
// -----------------------------------------------------
// Fiches procédurales publiées par la Commune. Les coûts
// et délais reprennent les pratiques habituelles des
// communes sénégalaises ; la grille officielle des droits
// et redevances fait foi à la mairie et peut être
// affichée au guichet.
// =====================================================

import type { ServiceCat } from "./services";
import { coordonnees } from "./commune";

export interface Demarche {
  slug: string;
  title: string;
  summary: string;
  steps: string[];
  requiredDocuments: string[];
  cost: string;
  timeline: string;
  serviceId: string;
  phone: string;
  email: string;
  department: string;
  location: string;
}

export function getServiceById(id: string): ServiceCat | undefined {
  const { services } = require("./services") as { services: ServiceCat[] };
  return services.find((s) => s.id === id);
}

const phone = coordonnees.telephone[0];
const email = coordonnees.emailProcedures;

export const demarches: Demarche[] = [
  {
    slug: "acte-de-naissance",
    title: "Obtenir un acte de naissance",
    summary:
      "Demander une copie ou un extrait d'acte de naissance pour vous-même ou pour un membre de votre famille.",
    steps: [
      "Remplissez le formulaire en ligne ou présentez-vous au guichet du service d'État civil.",
      "Fournissez les pièces justificatives demandées.",
      "Récupérez votre document à la date indiquée ou recevez-le par courrier.",
    ],
    requiredDocuments: [
      "Carte nationale d'identité ou passeport en cours de validité",
      "Livret de famille ou justificatif de filiation (le cas échéant)",
      "Jugement supplétif si l'acte n'a jamais été dressé",
    ],
    cost: "Délivrance de la copie : gratuite. Extrait : droits de timbre (≈ 100 FCFA).",
    timeline: "Sous 3 à 7 jours ouvrés.",
    serviceId: "etat-civil",
    phone,
    email,
    department: "Service d'État civil",
    location: "Mairie de Malika — Service d'État civil",
  },
  {
    slug: "extrait-de-naissance",
    title: "Obtenir un extrait d'acte de naissance",
    summary:
      "Demande d'extrait d'acte de naissance individuel ou collectif pour constitution d'un dossier.",
    steps: [
      "Remplissez le formulaire en ligne ou au guichet.",
      "Joignez les pièces d'identification.",
      "Réglez les droits de timbre applicables.",
      "Retirez le document à la date indiquée.",
    ],
    requiredDocuments: [
      "Carte nationale d'identité ou passeport",
      "Numéros des actes à compléter si connus (année, volume, numéro)",
    ],
    cost: "Droits de timbre (≈ 100 à 500 FCFA selon le type d'extrait).",
    timeline: "Sous 24 à 72 heures.",
    serviceId: "etat-civil",
    phone,
    email,
    department: "Service d'État civil",
    location: "Mairie de Malika — Service d'État civil",
  },
  {
    slug: "autorisation-de-construire",
    title: "Demander une autorisation de construire",
    summary:
      "Toute construction dans la commune doit faire l'objet d'une autorisation préalable respectant les règles d'urbanisme.",
    steps: [
      "Vérifiez la conformité de votre projet avec les règles d'urbanisme en vigueur.",
      "Constituez votre dossier technique (plans, titre de propriété).",
      "Déposez votre demande en ligne ou au service d'Urbanisme.",
      "Suivez l'avancement grâce à votre numéro de dossier.",
    ],
    requiredDocuments: [
      "Titre de propriété ou attestation foncière",
      "Plan de situation, plan de masse et plans des façades",
      "Note de présentation des travaux",
      "Pièce d'identité du propriétaire et du maître d'œuvre éventuel",
    ],
    cost: "Droits et redevances selon la grille communale des actes (affichée au service).",
    timeline: "Réponse dans un délai maximum de 2 mois après réception du dossier complet.",
    serviceId: "urbanisme",
    phone,
    email,
    department: "Service d'Urbanisme",
    location: "Mairie de Malika — Service d'Urbanisme",
  },
  {
    slug: "certificat-de-conformite",
    title: "Obtenir un certificat de conformité",
    summary:
      "Le certificat de conformité atteste que votre construction respecte l'autorisation délivrée.",
    steps: [
      "Déposez votre demande après l'achèvement des travaux.",
      "La commission de contrôle procède à la visite de l'ouvrage.",
      "Récupérez votre certificat à la mairie.",
    ],
    requiredDocuments: [
      "Copie de l'autorisation de construire",
      "Pièce d'identité du propriétaire",
      "Attestation de dépôt de demande",
    ],
    cost: "Redevance de contrôle selon la grille communale des actes.",
    timeline: "Dans un délai d'environ 1 mois après la visite de conformité.",
    serviceId: "urbanisme",
    phone,
    email,
    department: "Service d'Urbanisme",
    location: "Mairie de Malika — Service d'Urbanisme",
  },
  {
    slug: "patente-ou-licence",
    title: "Obtenir une patente ou une licence",
    summary:
      "Inscription et renouvellement de la patente pour les activités commerciales et artisanales.",
    steps: [
      "Renseignez votre activité auprès du service des Recettes.",
      "Déposez les pièces justificatives.",
      "Réglez la taxe due et retirez votre patente.",
    ],
    requiredDocuments: [
      "Registre de commerce et du crédit mobilier ou carte d'identité professionnelle",
      "Pièce d'identité",
      "Justificatif d'emplacement ou d'occupation",
    ],
    cost: "Droits de patente calculés selon la catégorie d'activité (grille des recettes).",
    timeline: "Sous 8 à 15 jours ouvrés.",
    serviceId: "fiscalite",
    phone,
    email,
    department: "Service des Recettes",
    location: "Mairie de Malika — Bureau des recettes",
  },
  {
    slug: "marie",
    title: "Se marier en mairie",
    summary:
      "Organiser votre mariage civil à la mairie de Malika et connaître les pièces à fournir.",
    steps: [
      "Constituez votre dossier de mariage complet.",
      "Les bans sont publiés pendant 10 jours à la mairie.",
      "Célébration civile du mariage par l'officier d'état civil.",
      "Remise du livret de famille et de l'acte de mariage.",
    ],
    requiredDocuments: [
      "Pièces d'identité des époux et de leurs témoins",
      "Actes de naissance des époux (datant de moins de 3 mois)",
      "Certificat de résidence ou de domicile",
      "Certificat médical prénuptial",
    ],
    cost: "Droits d'état civil et frais de publication des bans selon la grille communale.",
    timeline: "Célébration possible à partir de 10 jours après la publication des bans.",
    serviceId: "etat-civil",
    phone,
    email,
    department: "Service d'État civil",
    location: "Mairie de Malika — Service d'État civil",
  },
  {
    slug: "bail-communal",
    title: "Demander un bail communal",
    summary:
      "Demande de bail pour l'exploitation d'un emplacement sur le domaine public communal.",
    steps: [
      "Déposez une demande motivée auprès du service du Domaine.",
      "La commission domaniale étudie le dossier.",
      "Signature du bail et paiement des redevances annuelles.",
    ],
    requiredDocuments: [
      "Demande motivée précisant l'emplacement et l'usage",
      "Pièce d'identité du demandeur",
      "Justificatifs de l'activité projetée",
    ],
    cost: "Redevances domaniales annuelles selon la grille communale des baux.",
    timeline: "Instruction sous 1 à 2 mois après avis de la commission domaniale.",
    serviceId: "marches-occupations",
    phone,
    email,
    department: "Service du Domaine",
    location: "Mairie de Malika — Service du Domaine",
  },
];