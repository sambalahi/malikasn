// =====================================================
// ÉVÉNEMENTS MUNICIPAUX — COMMUNE DE MALIKA
// =====================================================

export interface EventItem {
  id: string;
  title: string;
  type: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image?: string;
}

export const eventTypes = [
  "Réunion",
  "Cérémonie",
  "Événement",
  "Activité sportive",
  "Activité culturelle",
  "Campagne",
  "Consultation citoyenne",
];

export const events: EventItem[] = [
  {
    id: "conseil-municipal-01",
    title: "Session du Conseil municipal",
    type: "Réunion",
    date: "2026-09-18",
    time: "10:00",
    location: "Mairie de Malika — Salle du Conseil",
    description:
      "Session ordinaire du Conseil municipal. Les points à l'ordre du jour seront publiés avant la tenue de la session.",
  },
  {
    id: "nettoiement-communal-01",
    title: "Opération de nettoiement communal",
    type: "Campagne",
    date: "2026-09-12",
    time: "08:00",
    location: "Rassemblement devant la mairie",
    description:
      "Journée citoyenne de nettoiement des quartiers. Résidents et associations sont invités à y participer.",
  },
  {
    id: "journees-cultures-01",
    title: "Animation culturelle des quartiers",
    type: "Activité culturelle",
    date: "2026-09-26",
    time: "16:00",
    location: "Quartiers de la commune",
    description:
      "Expressions artistiques des différents quartiers : musique, danse, contes et gastronomie locale.",
  },
  {
    id: "cons-consultation-01",
    title: "Consultation citoyenne — cadre de vie",
    type: "Consultation citoyenne",
    date: "2026-10-03",
    time: "09:30",
    location: "Mairie de Malika",
    description:
      "Réunion d'échange avec les habitants sur les priorités d'amélioration du cadre de vie dans les quartiers.",
  },
  {
    id: "tournoi-sportif-01",
    title: "Tournoi inter-quartiers de football",
    type: "Activité sportive",
    date: "2026-10-11",
    time: "15:00",
    location: "Terrain de football communal",
    description:
      "Tournoi de football réunissant les équipes des quartiers de Malika.",
  },
  {
    id: "consultation-budget-01",
    title: "Concertation préparatoire au budget communal",
    type: "Consultation citoyenne",
    date: "2026-11-06",
    time: "10:00",
    location: "Mairie de Malika",
    description:
      "Échanges préparatoires autour des priorités budgétaires de la commune pour le prochain exercice.",
  },
];