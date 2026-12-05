// =====================================================
// SERVICES MUNICIPAUX — MALIKA
// -----------------------------------------------------
// Fiches des services accessibles via le portail. Les
// coûts et délais reprennent les pratiques habituelles
// des communes sénégalaises ; la grille officielle des
// droits et redevances fait foi au guichet.
// =====================================================

export interface ServiceCat {
  id: string;
  name: string;
  description: string;
  audience: string;
  requiredDocuments: string[];
  cost: string;
  timeline: string;
  location: string;
  hours: string;
  faq: { q: string; a: string }[];
  contactDepartment: string;
  [key: string]: unknown;
}

const HORAIRES = "Lundi – Vendredi : 08:00 – 16:00 (guichet : 08:00 – 15:00)";

export const services: ServiceCat[] = [
  {
    id: "etat-civil",
    name: "État civil",
    description:
      "Toutes les démarches liées aux actes d'état civil : naissance, mariage, décès, copies et extraits d'actes.",
    audience: "Tous les citoyens résidant sur le territoire de la commune de Malika.",
    requiredDocuments: [
      "Carte nationale d'identité ou passeport",
      "Livret de famille ou justificatif de filiation selon la démarche",
      "Jugement supplétif si l'acte n'a jamais été dressé",
    ],
    cost: "Copie d'acte : gratuite. Extrait : droits de timbre (≈ 100 à 500 FCFA).",
    timeline: "Copie sous 3 à 7 jours ouvrés ; extrait sous 24 à 72 heures.",
    location: "Mairie de Malika — Service d'État civil",
    hours: HORAIRES,
    contactDepartment: "Service d'État civil",
    faq: [
      {
        q: "Quels sont les horaires d'ouverture du service d'état civil ?",
        a: "Le service reçoit le public du lundi au vendredi de 8 h à 16 h. En période de forte affluence (rentrée scolaire, fin d'année), nous vous invitons à vous présenter tôt.",
      },
      {
        q: "Comment obtenir une copie d'acte de naissance ?",
        a: "Préparez votre demande en ligne via le formulaire du portail ou présentez-vous au service avec votre pièce d'identité. La copie d'acte est délivrée gratuitement à la mairie.",
      },
    ],
  },
  {
    id: "urbanisme",
    name: "Urbanisme",
    description:
      "Demande de certificat de conformité, d'autorisation de construire, d'alignement et toutes démarches liées à l'urbanisme et à la construction.",
    audience: "Propriétaires, promoteurs et tout citoyen souhaitant bâtir dans la commune.",
    requiredDocuments: [
      "Titre de propriété ou attestation foncière",
      "Plans (situation, masse, façades) et note de présentation",
      "Pièce d'identité du propriétaire",
    ],
    cost: "Droits d'étude de dossier selon la grille communale des actes (affichée au service).",
    timeline: "Autorisation dans un délai maximal de 2 mois après dossier complet.",
    location: "Mairie de Malika — Service d'Urbanisme",
    hours: HORAIRES,
    contactDepartment: "Service d'Urbanisme",
    faq: [
      {
        q: "Puis-je suivre ma demande en ligne ?",
        a: "Oui. Dès le dépôt de votre dossier, vous recevez un numéro de suivi qui vous permet de consulter l'état d'avancement de votre demande sur ce portail.",
      },
    ],
  },
  {
    id: "fiscalite",
    name: "Fiscalité locale",
    description:
      "Information et gestion de la fiscalité locale : taxes, impôts, patentes, licences et autres contributions communales.",
    audience: "Particuliers et professionnels assujettis aux taxes communales.",
    requiredDocuments: [
      "Pièce d'identité",
      "Justificatifs d'activité ou d'occupation pour les professionnels",
    ],
    cost: "Droits calculés selon la grille des recettes de la commune.",
    timeline: "Sous 8 à 15 jours ouvrés.",
    location: "Mairie de Malika — Service des Recettes",
    hours: HORAIRES,
    contactDepartment: "Service des Recettes",
    faq: [
      {
        q: "Où payer mes taxes communales ?",
        a: "Les taxes se règlent au bureau des recettes de la mairie pendant les heures d'ouverture. Un justificatif de paiement est délivré par ce service.",
      },
    ],
  },
  {
    id: "paiement",
    name: "Paiement / Taxes",
    description:
      "Paiement des taxes et redevances communales sur place au guichet des recettes.",
    audience: "Toute personne devant régler une taxe ou redevance à la commune.",
    requiredDocuments: ["Votre référence de paiement (avis, facture, titre de recette)"],
    cost: "Variable selon la taxe concernée.",
    timeline: "Immédiat au guichet.",
    location: "Mairie de Malika — Bureau des recettes",
    hours: HORAIRES,
    contactDepartment: "Service des Recettes",
    faq: [],
  },
  {
    id: "autorisations",
    name: "Autorisations",
    description:
      "Demandes d'autorisation d'occupation ou d'usage relevant de la compétence du maire (spectacles, événements, etc.).",
    audience: "Organisateurs d'événements, artisans, commerçants et habitants.",
    requiredDocuments: [
      "Demande motivée précisant l'objet et la date",
      "Pièce d'identité du demandeur",
      "Justificatifs utiles selon la nature de l'autorisation",
    ],
    cost: "Selon la grille communale des actes.",
    timeline: "Sous 8 à 15 jours ouvrés.",
    location: "Mairie de Malika — Cabinet du Maire",
    hours: HORAIRES,
    contactDepartment: "Cabinet du Maire",
    faq: [],
  },
  {
    id: "reclamations",
    name: "Réclamations",
    description:
      "Déposer une réclamation en lien avec un service municipal ou une situation administrative.",
    audience: "Tous les citoyens.",
    requiredDocuments: ["Tout justificatif utile à votre réclamation"],
    cost: "Gratuit",
    timeline: "Accusé de réception sous 48 h ; réponse sous 5 à 10 jours ouvrés.",
    location: "Mairie de Malika — Guichet unique, ou en ligne",
    hours: HORAIRES,
    contactDepartment: "Guichet unique",
    faq: [],
  },
  {
    id: "location-salles",
    name: "Location de salles",
    description:
      "Réservation des salles communales pour vos événements : réunions, cérémonies familiales, formations.",
    audience: "Particuliers, associations et entreprises.",
    requiredDocuments: [
      "Demande écrite précisant l'usage attendu et la date",
      "Pièce d'identité du demandeur",
    ],
    cost: "Selon le tarif des salles communales (affiché en mairie).",
    timeline: "Confirmation sous 72 heures.",
    location: "Mairie de Malika — Service de la Vie associative",
    hours: HORAIRES,
    contactDepartment: "Service de la Vie associative",
    faq: [],
  },
  {
    id: "equipements-sportifs",
    name: "Équipements sportifs",
    description:
      "Réservation et accès aux équipements sportifs municipaux, information sur les infrastructures.",
    audience: "Clubs, associations sportives et habitants.",
    requiredDocuments: [
      "Demande motivée (club, association, projet sportif)",
      "Pièce d'identité ou liste des responsables",
    ],
    cost: "Gratuit ou selon la convention d'occupation pour les clubs.",
    timeline: "Sous 8 à 15 jours ouvrés.",
    location: "Mairie de Malika — Service des Sports",
    hours: HORAIRES,
    contactDepartment: "Service des Sports",
    faq: [],
  },
  {
    id: "marches-occupations",
    name: "Marchés et occupations",
    description:
      "Gestion des marchés, des occupations du domaine public et des emplacements commerciaux.",
    audience: "Commerçants, grossistes, artisans des marchés de Malika.",
    requiredDocuments: [
      "Demande motivée précisant l'emplacement et l'usage",
      "Pièce d'identité du demandeur",
      "Justificatifs de l'activité",
    ],
    cost: "Redevances domaniales selon la grille communale des baux.",
    timeline: "Instruction sous 1 à 2 mois après avis de la commission domaniale.",
    location: "Mairie de Malika — Service Commerce",
    hours: HORAIRES,
    contactDepartment: "Service du Commerce et de l'Économie",
    faq: [],
  },
  {
    id: "legalisations",
    name: "Légalisations",
    description:
      "Légalisation de signatures et authentification de documents administratifs.",
    audience: "Tous les citoyens et professionnels.",
    requiredDocuments: [
      "Document original à légaliser",
      "Pièce d'identité du signataire",
    ],
    cost: "Droit de timbre : ≈ 100 FCFA par signature.",
    timeline: "Le jour même, pendant les heures d'ouverture.",
    location: "Mairie de Malika — Secrétariat général",
    hours: HORAIRES,
    contactDepartment: "Secrétariat général",
    faq: [],
  },
  {
    id: "bornage",
    name: "Bornage",
    description:
      "Services relatifs au bornage et aux limites de parcelles relevant de la compétence communale.",
    audience: "Propriétaires et promoteurs immobiliers.",
    requiredDocuments: [
      "Titre de propriété ou attestation foncière",
      "Pièce d'identité du demandeur",
    ],
    cost: "Droits de bornage selon la grille communale des actes.",
    timeline: "Sous 1 mois environ après réception du dossier.",
    location: "Mairie de Malika — Service d'Urbanisme",
    hours: HORAIRES,
    contactDepartment: "Service d'Urbanisme",
    faq: [],
  },
  {
    id: "voirie",
    name: "Voirie",
    description:
      "Travaux, entretien et signalement relatifs à la voirie communale, aux rues et à l'éclairage public.",
    audience: "Habitants, usagers de la route, commerçants.",
    requiredDocuments: ["Sans objet pour un simple signalement"],
    cost: "Gratuit pour un signalement.",
    timeline: "Signalement transmis au service technique sous 48 h.",
    location: "Mairie de Malika — Service Technique",
    hours: HORAIRES,
    contactDepartment: "Service Technique Municipal",
    faq: [],
  },
  {
    id: "publicite",
    name: "Publicité",
    description:
      "Autorisation d'affichage publicitaire et gestion de la publicité sur le domaine public communal.",
    audience: "Enseignes, panneaux publicitaires, affichage local.",
    requiredDocuments: [
      "Bordereau descriptif de l'affichage",
      "Justificatif d'emplacement",
    ],
    cost: "Redevance publicitaire selon la grille communale.",
    timeline: "Sous 8 à 15 jours ouvrés.",
    location: "Mairie de Malika — Service du Domaine",
    hours: HORAIRES,
    contactDepartment: "Service du Domaine",
    faq: [],
  },
  {
    id: "stationnement",
    name: "Stationnement",
    description:
      "Informations sur le stationnement dans la commune, zones et tarifs éventuels.",
    audience: "Automobilistes et résidents.",
    requiredDocuments: ["Pièce d'identité pour toute demande particulière"],
    cost: "Selon la grille communale des redevances.",
    timeline: "—",
    location: "Mairie de Malika — Service de la Voirie",
    hours: HORAIRES,
    contactDepartment: "Service de la Voirie",
    faq: [],
  },
  {
    id: "autres",
    name: "Autres services",
    description:
      "Retrouvez ici les autres services de la municipalité et signalez toute démarche non listée.",
    audience: "Tous les citoyens.",
    requiredDocuments: ["Variable selon la demande"],
    cost: "Variable selon la demande.",
    timeline: "Réponse sous 5 jours ouvrés.",
    location: "Mairie de Malika — Guichet unique",
    hours: HORAIRES,
    contactDepartment: "Guichet unique",
    faq: [],
  },
];