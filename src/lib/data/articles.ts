// =====================================================
// ACTUALITÉS — COMMUNE DE MALIKA
// =====================================================

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image: string;
  date: string;
  author: string;
  featured?: boolean;
  tags: string[];
}

export const newsCategories = [
  "Commune",
  "Institution",
  "Travaux",
  "Jeunesse",
  "Femmes",
  "Sport",
  "Culture",
  "Environnement",
  "Éducation",
  "Santé",
  "Économie",
  "Événements",
];

export const articles: Article[] = [
  {
    slug: "portail-numerique-de-malika",
    title: "Malika lance son portail numérique municipal",
    excerpt:
      "La commune de Malika franchit une nouvelle étape dans la modernisation de ses services publics avec le lancement de son portail officiel malika.sn.",
    content: `
<p>La commune de Malika poursuit sa transformation numérique. Le nouveau portail <strong>malika.sn</strong> constitue une vitrine institutionnelle moderne et un véritable guichet de services pour les citoyens.</p>

<h2>Un portail au service de la population</h2>
<p>Conçu selon les meilleurs standards internationaux, le portail permet notamment de :</p>
<ul>
<li>Consulter les informations officielles de la commune ;</li>
<li>Préparer ses démarches administratives en ligne ;</li>
<li>Suivre l'actualité et les projets de la municipalité ;</li>
<li>Signaler un problème dans son quartier ;</li>
<li>Accéder aux documents et délibérations.</li>
</ul>

<p>L'ensemble des espaces du portail sera enrichi au fil de l'année par les services communaux, pour un service public toujours plus accessible au plus grand nombre.</p>
`,
    category: "Commune",
    image: "/images/portail-numerique.jpg",
    date: "2026-09-01",
    author: "Service Communication — Commune de Malika",
    featured: true,
    tags: ["numérique", "services", "transformation"],
  },
  {
    slug: "campagne-assainissement",
    title: "Campagne d'assainissement dans les quartiers",
    excerpt:
      "La municipalité mobilise les moyens pour l'assainissement et la propreté dans l'ensemble des quartiers de Malika.",
    content: `
<p>Une vaste campagne d'assainissement et de nettoiement est engagée dans les quartiers de la commune. L'objectif : améliorer la salubrité des espaces publics et prévenir les risques d'inondation en saison des pluies.</p>

<h2>Un plan d'action coordonné</h2>
<p>Les opérations mobilisent les équipes techniques municipales ainsi que les acteurs du cadre de vie. La participation des habitants et des associations de quartier est essentielle à la réussite de ces opérations.</p>

<p>La saison des pluies commande une vigilance particulière : chaque habitant est invité à ne pas déposer d'ordures dans les canaux et à signaler tout point d'obstruction via la rubrique « Signaler un problème ».</p>
`,
    category: "Environnement",
    image: "/images/equipe-commune.jpg",
    date: "2026-08-20",
    author: "Service Communication — Commune de Malika",
    tags: ["assainissement", "environnement", "quartiers"],
  },
  {
    slug: "projet-jeunesse-formation",
    title: "Des programmes de formation pour la jeunesse",
    excerpt:
      "La commune soutient la jeunesse en développant des programmes de formation, d'insertion et d'entrepreneuriat.",
    content: `
<p>La jeunesse constitue une priorité pour la municipalité. Des programmes de formation professionnelle et d'accompagnement à l'entrepreneuriat sont déployés, en lien avec les partenaires et organisations de jeunesse.</p>

<h2>Comment participer ?</h2>
<p>Les inscriptions et les informations pratiques seront communiquées par les services de la jeunesse et par le portail malika.sn. Restez informés via la rubrique jeunesse et les annonces municipales.</p>

<p>Pour toute information sur les programmes en cours, adressez-vous au service de la jeunesse de la mairie ou suivez les annonces publiées régulièrement sur le portail.</p>
`,
    category: "Jeunesse",
    image: "/images/jeunesse-formation.jpg",
    date: "2026-08-12",
    author: "Service Jeunesse — Commune de Malika",
    tags: ["jeunesse", "formation", "emploi"],
  },
  {
    slug: "travaux-voirie",
    title: "Travaux de voirie : ce qu'il faut savoir",
    excerpt:
      "Point sur les travaux de voirie engagés dans la commune : périmètres, durées et impacts sur la circulation.",
    content: `
<p>Des travaux d'aménagement et de réfection de la voirie sont en cours ou programmés dans plusieurs secteurs de la commune.</p>

<h2>Informations pratiques</h2>
<p>Les riverains concernés seront informés en amont par voie d'affichage et par les canaux de la commune. Pendant la durée des travaux, des déviations peuvent être mises en place. La circulation sera rétablie dès la fin des opérations.</p>

<p>Les annonces officielles et les avis de travaux sont également affichés dans les quartiers concernés ainsi que sur les panneaux de la mairie.</p>
`,
    category: "Travaux",
    image: "/images/voirie-urbanisme.jpg",
    date: "2026-07-28",
    author: "Service Technique — Commune de Malika",
    tags: ["travaux", "voirie", "urbanisme"],
  },
  {
    slug: "fete-de-la-culture",
    title: "La culture à l'honneur dans la commune",
    excerpt:
      "Chants, danses et expressions culturelles : des rendez-vous sont préparés par les artistes et associations de Malika.",
    content: `
<p>La commune de Malika regorge de talents culturels. Les artistes locaux et les associations préparent des moments forts qui mettent en valeur le patrimoine culturel du territoire.</p>

<h2>Soutien à la création locale</h2>
<p>La municipalité encourage les initiatives culturelles et l'expression artistique. Un calendrier des rendez-vous culturels sera publié dans l'agenda municipal.</p>
`,
    category: "Culture",
    image: "/images/culture.jpg",
    date: "2026-07-15",
    author: "Service Communication — Commune de Malika",
    tags: ["culture", "artistes", "événements"],
  },
  {
    slug: "femmes-entrepreneures",
    title: "Accompagner les femmes entrepreneures",
    excerpt:
      "Des dispositifs d'accompagnement et de financement sont mis à l'étude pour soutenir l'entrepreneuriat féminin.",
    content: `
<p>L'entrepreneuriat féminin bénéficie d'une attention particulière. La commune travaille avec ses partenaires pour améliorer l'accès des femmes aux dispositifs de financement et aux programmes d'accompagnement.</p>

<h2>Un accompagnement de proximité</h2>
<p>Les femmes porteuses de projets pourront se renseigner auprès des services communaux et des organisations partenaires. La rubrique « Femmes » du portail présentera l'ensemble des dispositifs disponibles.</p>
`,
    category: "Femmes",
    image: "/images/femmes.jpg",
    date: "2026-07-06",
    author: "Service Communication — Commune de Malika",
    tags: ["femmes", "entrepreneuriat", "financement"],
  },
  {
    slug: "ecoliers-rentree",
    title: "Préparer une bonne rentrée scolaire",
    excerpt:
      "La commune se mobilise avec les écoles pour accompagner les élèves et les familles à l'occasion de la rentrée.",
    content: `
<p>La réussite scolaire de nos jeunes est un enjeu majeur. À l'occasion de la rentrée, la commune rappelle son engagement auprès des écoles et des familles de Malika, aux côtés des équipes pédagogiques.</p>

<h2>Le soutien aux familles</h2>
<p>Les familles peuvent s'appuyer sur les établissements scolaires et sur les services communaux pour toute difficulté rencontrée. Les parents sont invités à se rapprocher de l'école de leur quartier dès la rentrée.</p>
`,
    category: "Éducation",
    image: "/images/ecole.jpg",
    date: "2026-06-25",
    author: "Service Communication — Commune de Malika",
    tags: ["éducation", "scolarité", "enfance"],
  },
  {
    slug: "sante-de-proximite",
    title: "La santé de proximité, une priorité",
    excerpt:
      "Améliorer l'accès aux soins de proximité constitue un engagement fort de la municipalité.",
    content: `
<p>L'accès à la santé de proximité est une priorité pour la commune. Des actions de sensibilisation et d'amélioration des conditions d'accès aux soins sont engagées avec les postes de santé du territoire. Les campagnes et journées d'action seront annoncées sur ce portail.</p>
`,
    category: "Santé",
    image: "/images/sante.jpg",
    date: "2026-06-12",
    author: "Service Communication — Commune de Malika",
    tags: ["santé", "postes de santé"],
  },
  {
    slug: "tournoi-de-football",
    title: "Un tournoi de football pour les quartiers",
    excerpt:
      "Le sport, facteur de cohésion sociale : un tournoi réunissant les équipes des quartiers de la commune est en préparation.",
    content: `
<p>Le sport joue un rôle essentiel dans la cohésion sociale et l'occupation de la jeunesse. Un tournoi de football inter-quartiers est organisé à l'initiative de la commune et des comités sportifs locaux.</p>

<h2>Calendrier et inscriptions</h2>
<p>Les dates, horaires et lieux des matchs seront communiqués par les comités organisateurs et le service des sports de la mairie.</p>
`,
    category: "Sport",
    image: "/images/football.jpg",
    date: "2026-06-02",
    author: "Service des Sports — Commune de Malika",
    tags: ["sport", "football", "jeunesse"],
  },
  {
    slug: "economie-locale-marche",
    title: "Soutenir l'économie locale et les marchés",
    excerpt:
      "La municipalité accompagne les commerçants et travaille à l'amélioration des conditions d'exploitation des marchés.",
    content: `
<p>Les marchés et le commerce local sont des moteurs de l'économie de Malika. La commune s'attache à améliorer leurs conditions d'exploitation et à soutenir les acteurs économiques, en concertation avec les organisations de commerçants.</p>
`,
    category: "Économie",
    image: "/images/marche.jpg",
    date: "2026-05-24",
    author: "Service Communication — Commune de Malika",
    tags: ["économie", "marchés", "commerçants"],
  },
  {
    slug: "environnement-plage",
    title: "Protéger nos espaces naturels et la plage",
    excerpt:
      "Des actions de nettoyage et de sensibilisation sont menées pour la protection de la plage et des espaces naturels.",
    content: `
<p>Le littoral de Malika est un patrimoine naturel précieux. Des opérations de nettoyage et des actions de sensibilisation à l'environnement sont organisées avec les volontaires et les associations. Ensemble, préservons le littoral et les espaces naturels de Malika pour les générations futures.</p>
`,
    category: "Environnement",
    image: "/images/plage.jpg",
    date: "2026-05-10",
    author: "Service Communication — Commune de Malika",
    tags: ["environnement", "plage", "littoral"],
  },
];