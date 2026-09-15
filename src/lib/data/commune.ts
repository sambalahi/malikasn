// =====================================================
// DONNÉES COMMUNALES — MALIKA
// -----------------------------------------------------
// Informations publiées telles quelles par la Commune.
// Les chiffres indicatifs sont arrondis ; la municipalité
// publiera les valeurs consolidées via le back-office.
// ⚠ AVANT MISE EN PRODUCTION : valider les coordonnées,
// téléphones, emails et chiffres exacts avec les services.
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
    name: "Medina Peul 1",
    slug: "",
    description:
      "Cœur historique de la commune, le long de la route principale reliant Malika à l'axe Keur Massar.",
  },
  {
    name: "Nguikh",
    slug: "nguikh",
    description:
      "Zone d'habitat dense et de commerces de proximité, en forte extension.",
  },
  {
    name: "Malika village",
    slug: "malika-village",
    description:
      "Le terroir d'origine, berceau de la commune et de son organisation sociale et associative.",
  },
  {
    name: "Quartier du Marché",
    slug: "quartier-du-marche",
    description:
      "Pôle commercial de la commune autour du marché, des équipements publics et des services.",
  },
  {
    name: "Zones d'extension",
    slug: "zones-d-extension",
    description:
      "Espaces en urbanisation accélérée, concernés par les programmes de lotissement et de viabilisation.",
  },
];

export const chiffresCles = {
  // Chiffres donnés à titre informatif — à confirmer par les services
  population: "≈ 56 707 habitants",
  superficie: "≈ 11.6 km²",
  quartiers: "32 quartiers",
  projets: "En cours de programmation",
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

export const coordonnees = {
  // ⚠ À VALIDER PAR LA COMMUNE avant mise en ligne
  adresse: "Mairie de Malika, Hôtel de Ville",
  adresse2: "Malika — département de Keur Massar, région de Dakar",
  telephone: ["+221 33 878 22 25", "+221 77 108 85 34"],
  email: "contact@malika.sn",
  emailProcedures: "secretariat@malika.sn",
  horaires: "Lundi – Vendredi : 08:00 – 17:00",
  // Position approximative (centre de la commune)
  position: [14.7723, -17.3673] as [number, number],
};