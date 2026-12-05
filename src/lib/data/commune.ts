// =====================================================
// DONNÉES COMMUNALES — MALIKA
// -----------------------------------------------------
// Informations publiées par la Commune, modifiables
// via le back-office (rubrique « Contenus »).
// =====================================================

export interface Quartier {
  name: string;
  slug: string;
  description: string;
  image?: string;
  population?: string;
  superficie?: string;
  phone?: string;
  email?: string;
  landmarks?: string[];
  infrastructure?: string;
}

export const quartiers: Quartier[] = [
  {
    name: "Malika Sud",
    slug: "malika-sud",
    description:
      "Quartier sud de la commune de Malika.",
    phone: "77 558 18 44",
  },
  {
    name: "Darou Salam",
    slug: "darou-salam",
    description:
      "Quartier Darou Salam de la commune de Malika.",
    phone: "77 185 37 70",
  },
  {
    name: "Todd-Ba",
    slug: "todd-ba",
    description:
      "Quartier Todd-Ba de la commune de Malika.",
    phone: "77 635 77 19",
  },
  {
    name: "Médinetoul Mounawara",
    slug: "medinetoul-mounawara",
    description:
      "Quartier Médinetoul Mounawara de la commune de Malika.",
    phone: "77 655 24 79",
  },
  {
    name: "Santhiaba Ndiago",
    slug: "santhiaba-ndiago",
    description:
      "Quartier Santhiaba Ndiago de la commune de Malika.",
    phone: "77 225 03 93",
  },
  {
    name: "Arafat",
    slug: "arafat",
    description:
      "Quartier Arafat de la commune de Malika.",
    phone: "77 277 94 95",
  },
  {
    name: "Diamaguène 2",
    slug: "diamaguene-2",
    description:
      "Quartier Diamaguène 2 de la commune de Malika.",
    phone: "77 411 78 66",
  },
  {
    name: "Malika Nord Extension",
    slug: "malika-nord-extension",
    description:
      "Quartier Malika Nord Extension de la commune de Malika.",
    phone: "77 563 83 34",
  },
  {
    name: "Dioubo",
    slug: "dioubo",
    description:
      "Quartier Dioubo de la commune de Malika.",
    phone: "77 147 08 10",
  },
  {
    name: "Medina Peulh 1",
    slug: "medina-peulh-1",
    description:
      "Quartier Medina Peulh 1 de la commune de Malika.",
    phone: "77 396 51 85",
  },
  {
    name: "Malika Sur Mer",
    slug: "malika-sur-mer",
    description:
      "Quartier Malika Sur Mer de la commune de Malika.",
    phone: "77 670 56 26",
  },
  {
    name: "Sam 1",
    slug: "sam-1",
    description:
      "Quartier Sam 1 de la commune de Malika.",
    phone: "77 968 85 85",
  },
  {
    name: "Diamalaye",
    slug: "diamalaye",
    description:
      "Quartier Diamalaye de la commune de Malika.",
    phone: "77 340 40 34",
  },
  {
    name: "Cité Sonatel",
    slug: "cite-sonatel",
    description:
      "Quartier Cité Sonatel de la commune de Malika.",
    phone: "77 759 53 63",
  },
  {
    name: "Darou Salam Extension",
    slug: "darou-salam-extension",
    description:
      "Quartier Darou Salam Extension de la commune de Malika.",
    phone: "77 515 22 49",
  },
  {
    name: "Haal Poulaar",
    slug: "haal-poulaar",
    description:
      "Quartier Haal Poulaar de la commune de Malika.",
    phone: "76 481 01 40",
  },
  {
    name: "Mame Lamine Gadiaga",
    slug: "mame-lamine-gadiaga",
    description:
      "Quartier Mame Lamine Gadiaga de la commune de Malika.",
    phone: "Non renseigné",
  },
  {
    name: "Nguédiaga Montagne 1",
    slug: "nguediaga-montagne-1",
    description:
      "Quartier Nguédiaga Montagne 1 de la commune de Malika.",
    phone: "77 642 02 19",
  },
  {
    name: "Dimaguene 1",
    slug: "dimaguene-1",
    description:
      "Quartier Dimaguene 1 de la commune de Malika.",
    phone: "77 566 03 84",
  },
  {
    name: "Medina Peulh 2",
    slug: "medina-peulh-2",
    description:
      "Quartier Medina Peulh 2 de la commune de Malika.",
    phone: "77 413 21 25",
  },
  {
    name: "Kawsara",
    slug: "kawsara",
    description:
      "Quartier Kawsara de la commune de Malika.",
    phone: "78 349 90 96",
  },
  {
    name: "Medina Malika",
    slug: "medina-malika",
    description:
      "Quartier Medina Malika de la commune de Malika.",
    phone: "77 704 21 28",
  },
  {
    name: "Ansaar",
    slug: "ansaar",
    description:
      "Quartier Ansaar de la commune de Malika.",
    phone: "77 572 96 96",
  },
  {
    name: "Nguédiaga Montagne 2",
    slug: "nguediaga-montagne-2",
    description:
      "Quartier Nguédiaga Montagne 2 de la commune de Malika.",
    phone: "77 444 65 16",
  },
  {
    name: "Sam 2",
    slug: "sam-2",
    description:
      "Quartier Sam 2 de la commune de Malika.",
    phone: "76 829 35 59",
  },
  {
    name: "Malika Nord",
    slug: "malika-nord",
    description:
      "Quartier Malika Nord de la commune de Malika.",
    phone: "77 564 25 23",
  },
  {
    name: "Grand Malika",
    slug: "grand-malika",
    description:
      "Quartier Grand Malika de la commune de Malika.",
    phone: "77 011 18 24",
  },
  {
    name: "Darou Khoudoss",
    slug: "darou-khoudoss",
    description:
      "Quartier Darou Khoudoss de la commune de Malika.",
    phone: "77 657 23 89",
  },
  {
    name: "Diamaguène 3",
    slug: "diamaguene-3",
    description:
      "Quartier Diamaguène 3 de la commune de Malika.",
    phone: "77 553 84 77",
  },
  {
    name: "Demba Sall",
    slug: "demba-sall",
    description:
      "Quartier Demba Sall de la commune de Malika.",
    phone: "77 542 95 88",
  },
  {
    name: "Médinatoul Salam",
    slug: "medinatoul-salam",
    description:
      "Quartier Médinatoul Salam de la commune de Malika.",
    phone: "77 033 52 23",
  },
  {
    name: "Touba Malika",
    slug: "touba-malika",
    description:
      "Quartier Touba Malika de la commune de Malika.",
    phone: "77 641 41 88",
  },
];

export const chiffresCles = {
  population: "≈ 56 707 habitants",
  superficie: "≈ 11.6 km²",
  quartiers: "32 quartiers",
  region: "Dakar",
  departement: "Keur Massar",
};

export const geographie = {
  region: "Dakar",
  departement: "Keur Massar",
  position:
    "La commune de Malika est située dans le département de Keur Massar, dans la région de Dakar (Sénégal). Elle fait partie de la grande banlieue orientale de la capitale et s'étend autour de l'axe qui relie Keur Massar à la zone de Malika.",
  limites:
    "Elle est limitée au Nord par l’Océan atlantique, Au Sud et à l’est par la commune de Keur Massar et enfin à l’ouest par la commune de Yeumbeul Nord.",
  superficie: "≈ 11.6 km²",
};

export const histoire = {
  title: "Histoire de Malika",
  paragraphs: [
    "L’histoire de Malika remonte à 1904, année de la fondation du village religieux par Seydina Limamou Laye. Cette implantation marque le début de l’histoire religieuse et communautaire de Malika. En 1921, le village traditionnel est transféré vers son site actuel, marquant une nouvelle étape dans son développement et son organisation territoriale.",
    "En 1996, Malika est érigée en commune d’arrondissement, dans le cadre de la réforme de la décentralisation issue de la loi n° 96-06. Cette évolution renforce progressivement l’autonomie de la localité dans la gestion de ses affaires. Puis, en 2013, avec la mise en œuvre de l’Acte III de la décentralisation, consacré par la loi n° 2013-10, Malika devient une commune de plein exercice, à l’instar des autres collectivités territoriales du pays.",
    "En 2021, une nouvelle étape importante est franchie avec la création du département de Keur Massar, par le décret n° 2021-687 du 28 mai 2021. Malika devient alors le chef-lieu de l’arrondissement de Malika, qui regroupe les communes de Malika et de Keur Massar-Nord. Cette évolution confirme la place de Malika dans l’organisation administrative et territoriale de la région de Dakar.",
  ],
};

// =====================================================
// ANCIENS MAIRES — CHRONIQUE DE LA COMMUNE
// -----------------------------------------------------
// Fiches publiées par la Commune via le back-office
// (rubrique « Contenus » → « Anciens maires »).
// Chaque fiche porte l'identité, la photographie et
// la période de fonction du maire concerné.
// =====================================================

export interface AncienMaire {
  /** Nom complet de l'ancien maire. */
  name: string;
  /** Fonction exercée (par défaut « Maire de Malika »). */
  role?: string;
  /** Photo officielle : chemin local (/images/…, /uploads/…). */
  photo?: string;
  /** Début du mandat (ex. « 1996 »). */
  debut?: string;
  /** Fin du mandat (ex. « 2002 ») — vide si le mandat est en cours. */
  fin?: string;
  /** Biographie et actions marquantes du mandat. */
  delegation?: string;
  /** Parti ou liste électorale. */
  party?: string;
  /** Ordre d'affichage dans la rubrique. */
  sortOrder?: number;
}

export const anciensMaires: AncienMaire[] = [
  {
    name: "",
    role: "Maire de Malika",
    photo: "",
    debut: "1996",
    fin: "2002",
    delegation: "",
    party: "",
    sortOrder: 1,
  },
  {
    name: "",
    role: "Maire de Malika",
    photo: "",
    debut: "2002",
    fin: "2009",
    delegation: "",
    party: "",
    sortOrder: 2,
  },
  {
    name: "",
    role: "Maire de Malika",
    photo: "",
    debut: "2009",
    fin: "2014",
    delegation: "",
    party: "",
    sortOrder: 3,
  },
  {
    name: "",
    role: "Maire de Malika",
    photo: "",
    debut: "2014",
    fin: "2024",
    delegation: "",
    party: "",
    sortOrder: 4,
  },
];

/** Libellé de la période de fonction : « 1996 – 2002 ». */
export function periodeMaire(maire: Pick<AncienMaire, "debut" | "fin">): string {
  const debut = (maire.debut ?? "").trim();
  const fin = (maire.fin ?? "").trim();
  if (debut && fin) return `${debut} – ${fin}`;
  if (debut) return `Depuis ${debut}`;
  if (fin) return `Jusqu'en ${fin}`;
  return "";
}

export const coordonnees = {
  adresse: "Mairie de Malika, Hôtel de Ville",
  adresse2: "Malika — département de Keur Massar, région de Dakar",
  telephone: ["+221 33 878 22 25", "+221 77 108 85 34"],
  email: "contact@malika.sn",
  emailProcedures: "secretariat@malika.sn",
  horaires: "Lundi – Vendredi : 08:00 – 17:00",
  // Position approximative (centre de la commune)
  position: [14.7723, -17.3673] as [number, number],
  // Coordonnées de l'hôtel de ville (mairie)
  positionHotelDeVille: [14.799223775009553, -17.33680545118649] as [number, number],
};