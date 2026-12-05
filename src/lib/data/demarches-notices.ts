// =====================================================
// NOTICES EXPLICATIVES — DÉMARCHES MALIKA
// -----------------------------------------------------
// Notices affichées sous chaque fiche de démarche pour
// guider l'usager avant qu'il ne dépose sa demande.
// =====================================================

import type { Demarche } from "./demarches";

export interface DemarcheNotice {
  intro: string;
  ceQueCouvre?: string[];
  ceQueNeCouvrePas?: string[];
  bonASavoir?: string;
}

const voirie: DemarcheNotice = {
  intro:
    "Ce formulaire permet de signaler un problème sur la voirie communale (nids de poule, éclairage public, caniveaux, signalisation, dégradation de chaussée, etc.). Votre signalement est transmis au Service Technique Municipal qui programme l'intervention selon l'urgence et les moyens disponibles.",
  ceQueCouvre: [
    "Nids de poule et dégradations de la chaussée",
    "Éclairage public défectueux ou absent",
    "Caniveaux, égouts et drainage des eaux de pluie",
    "Signalisation routière et panneaux endommagés",
    "Trottoirs et accotements",
  ],
  ceQueNeCouvrePas: [
    "Les voies nationales et départementales (gérées par l'État)",
    "Les voiries situées dans les lotissements privés non remis à la commune",
  ],
  bonASavoir:
    "Une photo du problème et une localisation précise (rue, quartier, repère) accélèrent le traitement de votre signalement. Vous recevrez un accusé de réception par email si vous en avez indiqué un.",
};

const autre: DemarcheNotice = {
  intro:
    "Ce formulaire est destiné aux démarches qui ne figurent pas au catalogue du portail, aux demandes d'information générale ou à toute saisine du guichet unique de la mairie. Un agent vous oriente vers le service compétent.",
  ceQueCouvre: [
    "Toute demande d'information administrative",
    "Saisine du guichet unique de la mairie",
    "Demande de démarche non listée sur le portail",
  ],
  ceQueNeCouvrePas: [
    "Les dossiers déjà en cours (utilisez plutôt le suivi de dossier)",
    "Les contentieux devant les juridictions administratives",
  ],
  bonASavoir:
    "Précisez bien l'objet de votre demande et joignez tout document utile. Un numéro de suivi vous est communiqué pour connaître l'avancement de votre demande.",
};

const etatCivil: DemarcheNotice = {
  intro:
    "L'état civil délivre les actes de naissance, de mariage et de décès, ainsi que leurs copies et extraits. Certaines démarches (acte de naissance non dressé) nécessitent un jugement supplétif.",
  ceQueCouvre: [
    "Copie et extrait d'acte de naissance",
    "Copie et extrait d'acte de mariage",
    "Copie et extrait d'acte de décès",
  ],
  ceQueNeCouvrePas: [
    "La transcription d'actes établis à l'étranger (procédure spécifique)",
  ],
  bonASavoir:
    "La copie d'acte est délivrée gratuitement à la mairie. L'extrait est soumis aux droits de timbre (≈ 100 à 500 FCFA selon le type).",
};

const urbanisme: DemarcheNotice = {
  intro:
    "Toute construction ou modification d'ouvrage dans la commune doit faire l'objet d'une autorisation d'urbanisme préalable, délivrée après instruction du dossier complet.",
  ceQueCouvre: [
    "Autorisation de construire",
    "Certificat de conformité",
    "Certificat d'urbanisme / d'alignement",
  ],
  ceQueNeCouvrePas: [
    "Les constructions sur terrain non viabilisé ou en zone non constructible",
  ],
  bonASavoir:
    "Le délai d'instruction est de 2 mois maximum après réception d'un dossier complet. Un dossier incomplet allonge ce délai.",
};

const fiscalite: DemarcheNotice = {
  intro:
    "La fiscalité locale recouvre les taxes, impôts, patentes et licences communales. Le paiement s'effectue au bureau des recettes de la mairie.",
  ceQueCouvre: [
    "Patente et licence commerciale ou artisanale",
    "Taxes et contributions communales",
  ],
  ceQueNeCouvrePas: [
    "Les impôts directs nationaux (gérés par les services fiscaux de l'État)",
  ],
  bonASavoir:
    "Réglez vos taxes au guichet des recettes de la mairie, aux heures d'ouverture du service.",
};

const mariage: DemarcheNotice = {
  intro:
    "Le mariage civil est célébré à la mairie par l'officier d'état civil après publication des bans pendant 10 jours.",
  ceQueCouvre: ["Célébration du mariage civil", "Remise du livret de famille et de l'acte de mariage"],
  ceQueNeCouvrePas: ["La cérémonie religieuse (prestataire extérieur)"],
  bonASavoir:
    "Les actes de naissance des époux doivent dater de moins de 3 mois. Un certificat médical prénuptial est requis.",
};

const domaine: DemarcheNotice = {
  intro:
    "Le bail communal permet d'occuper un emplacement sur le domaine public de la commune, sous réserve d'avis favorable de la commission domaniale.",
  ceQueCouvre: [
    "Bail d'emplacement sur le domaine public communal",
    "Occupation commerciale sur les marchés communaux",
  ],
  ceQueNeCouvrePas: [
    "Les baux sur les terrains privés",
  ],
  bonASavoir:
    "Des redevances domaniales annuelles sont dues selon la grille communale des baux.",
};

const naissance: DemarcheNotice = {
  intro:
    "L'acte de naissance constitue le premier acte d'état civil. Il est indispensable pour établir la carte nationale d'identité, le passeport et inscrire un enfant sur le livret de famille.",
  ceQueCouvre: ["Copie et extrait d'acte de naissance"],
  ceQueNeCouvrePas: [],
  bonASavoir:
    "La déclaration de naissance doit être faite dans les délais légaux après la naissance. Passé ce délai, un jugement supplétif peut être nécessaire.",
};

const conformite: DemarcheNotice = {
  intro:
    "Le certificat de conformité atteste que les travaux réalisés respectent l'autorisation de construire délivrée. Il est délivré après visite de la commission de contrôle.",
  ceQueCouvre: ["Visite de conformité des travaux", "Délivrance du certificat de conformité"],
  ceQueNeCouvrePas: ["Les travaux réalisés sans autorisation préalable (procédure de régularisation distincte)"],
  bonASavoir:
    "Déposez votre demande après l'achèvement des travaux. La commission procède ensuite à la visite de l'ouvrage.",
};

const patente: DemarcheNotice = {
  intro:
    "La patente est la taxe due par les personnes exerçant une activité commerciale, industrielle ou artisanale dans la commune.",
  ceQueCouvre: ["Inscription à la patente", "Renouvellement de la patente"],
  ceQueNeCouvrePas: [],
  bonASavoir:
    "Le montant dépend de la catégorie d'activité et de la grille communale des recettes.",
};

export const demarcheNotice: Record<string, DemarcheNotice> = {
  "intervention-voirie": voirie,
  "autre-demande": autre,
  "acte-de-naissance": etatCivil,
  "extrait-de-naissance": etatCivil,
  "marie": mariage,
  "autorisation-de-construire": urbanisme,
  "certificat-de-conformite": conformite,
  "patente-ou-licence": patente,
  "bail-communal": domaine,
  default: {
    intro:
      "Cette démarche vous permet de préparer votre demande auprès du service compétent de la mairie de Malika. Un numéro de suivi vous est communiqué après dépôt.",
    bonASavoir:
      "Préparez vos pièces justificatives avant de vous présenter au guichet pour éviter un retour de dossier.",
  },
};

export function getNoticeForDemarche(demarche: Demarche): DemarcheNotice {
  return demarcheNotice[demarche.slug] ?? demarcheNotice["default"];
}
