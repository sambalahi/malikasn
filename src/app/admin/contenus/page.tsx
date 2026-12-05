"use client";

import { useState } from "react";
import {
  CollectionEditor,
  type CollectionConfig,
} from "@/components/admin/collection-editor";
import { articles, newsCategories } from "@/lib/data/articles";
import { events, eventTypes } from "@/lib/data/events";
import { projets } from "@/lib/data/projets";
import { documents, documentCategories } from "@/lib/data/documents";
import { services } from "@/lib/data/services";
import { demarches } from "@/lib/data/demarches";
import { quartiers, anciensMaires } from "@/lib/data/commune";
import { promos } from "@/lib/data/promos";
import { alertes } from "@/lib/data/alertes";
import { conseillers, commissions, type Commission } from "@/lib/data/institution";
import {
  IconAlertTriangle,
  IconBriefcase,
  IconCalendar,
  IconDocument,
  IconHistory,
  IconHome,
  IconMap,
  IconMegaphone,
  IconRepeat,
  IconStar,
  IconUsers,
} from "@/components/icons";

const radioButton =
  "flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors";

function buildConfigs(): Record<string, CollectionConfig> {
  const today = () => new Date().toISOString().slice(0, 10);

  const articlesConfig: CollectionConfig = {
    key: "articles",
    singular: "article",
    titleKey: "title",
    subtitleKey: "category",
    fallback: articles,
    makeNew: () => ({
      title: "",
      slug: "",
      category: newsCategories[0],
      date: today(),
      author: "Service Communication — Commune de Malika",
      excerpt: "",
      content: "",
      image: "",
      tags: [],
      featured: false,
    }),
    validate: (r) =>
      String(r.title ?? "").trim() ? null : "Le titre est obligatoire.",
    fields: [
      { type: "text", key: "title", label: "Titre", required: true, autoSlug: "slug" },
      { type: "text", key: "slug", label: "Slug (URL)", placeholder: "ex. campagne-assainissement" },
      { type: "select", key: "category", label: "Catégorie", options: newsCategories },
      { type: "date", key: "date", label: "Date" },
      { type: "text", key: "author", label: "Auteur" },
      { type: "image", key: "image", label: "Image de l'article", hint: "Photo d'illustration pour l'actualité" },
      { type: "textarea", key: "excerpt", label: "Résumé", rows: 3 },
      { type: "textarea", key: "content", label: "Contenu (HTML)", rows: 12, hint: "<p>…</p>, <h2>…</h2>, <ul><li>…</li></ul>" },
      { type: "tags", key: "tags", label: "Tags" },
      { type: "boolean", key: "featured", label: "À la une" },
    ],
  };

  const eventsConfig: CollectionConfig = {
    key: "events",
    singular: "événement",
    titleKey: "title",
    subtitleKey: "type",
    fallback: events,
    makeNew: () => ({
      title: "",
      type: eventTypes[0],
      date: today(),
      time: "10:00",
      location: "",
      description: "",
      image: "",
    }),
    validate: (r) =>
      String(r.title ?? "").trim() ? null : "Le titre est obligatoire.",
    fields: [
      { type: "text", key: "title", label: "Titre", required: true },
      { type: "select", key: "type", label: "Type", options: eventTypes },
      { type: "date", key: "date", label: "Date" },
      { type: "text", key: "time", label: "Heure" },
      { type: "text", key: "location", label: "Lieu" },
      { type: "image", key: "image", label: "Image de l'événement", hint: "Photo d'illustration pour l'événement" },
      { type: "textarea", key: "description", label: "Description", rows: 5 },
    ],
  };

  const projetsConfig: CollectionConfig = {
    key: "projets",
    singular: "projet",
    titleKey: "title",
    subtitleKey: "status",
    fallback: projets,
    makeNew: () => ({
      title: "",
      slug: "",
      status: "PLANIFIÉ",
      progress: 0,
      category: "",
      location: "",
      budget: "",
      timeline: "",
      supervisor: "",
      image: "",
      description: "",
      partners: [],
    }),
    validate: (r) => {
      if (!String(r.title ?? "").trim()) return "Le titre est obligatoire.";
      const p = Number(r.progress);
      if (!Number.isFinite(p) || p < 0 || p > 100) return "L'avancement doit être entre 0 et 100.";
      return null;
    },
    fields: [
      { type: "text", key: "title", label: "Titre", required: true, autoSlug: "slug" },
      { type: "text", key: "slug", label: "Slug (URL)" },
      { type: "select", key: "status", label: "Statut", options: ["PLANIFIÉ", "EN COURS", "ACHEVÉ"] },
      { type: "number", key: "progress", label: "Avancement (%)", min: 0, max: 100 },
      { type: "text", key: "category", label: "Catégorie" },
      { type: "text", key: "location", label: "Localisation" },
      { type: "text", key: "budget", label: "Budget" },
      { type: "text", key: "timeline", label: "Période" },
      { type: "text", key: "supervisor", label: "Service responsable" },
      { type: "image", key: "image", label: "Image du projet", hint: "Photo d'illustration du projet" },
      { type: "textarea", key: "description", label: "Description", rows: 5 },
      { type: "tags", key: "partners", label: "Partenaires" },
    ],
  };

  const documentsConfig: CollectionConfig = {
    key: "documents",
    singular: "document",
    titleKey: "title",
    subtitleKey: "category",
    fallback: documents,
    makeNew: () => ({
      title: "",
      category: documentCategories[0],
      year: String(new Date().getFullYear()),
      date: today(),
      description: "",
      format: "PDF",
      fileSize: "",
      size: 0,
      downloadUrl: "#",
    }),
    validate: (r) =>
      String(r.title ?? "").trim() ? null : "Le titre est obligatoire.",
    fields: [
      { type: "text", key: "title", label: "Titre", required: true },
      { type: "select", key: "category", label: "Catégorie", options: documentCategories },
      { type: "select", key: "format", label: "Format", options: ["PDF", "DOC", "XLS", "ODT"] },
      { type: "text", key: "year", label: "Année" },
      { type: "date", key: "date", label: "Date" },
      { type: "text", key: "fileSize", label: "Taille (ex. 1,8 Mo)" },
      { type: "number", key: "size", label: "Taille en Ko" },
      { type: "text", key: "downloadUrl", label: "Lien de téléchargement" },
      { type: "image", key: "image", label: "Image de couverture", hint: "Vignette affichée sur le portail" },
      { type: "textarea", key: "description", label: "Description", rows: 3 },
    ],
  };

  const servicesConfig: CollectionConfig = {
    key: "services",
    singular: "service",
    titleKey: "name",
    subtitleKey: "contactDepartment",
    fallback: services,
    makeNew: () => ({
      id: "",
      name: "",
      description: "",
      audience: "",
      requiredDocuments: [],
      cost: "",
      timeline: "",
      location: "",
      hours: "Lundi – Vendredi : 08:00 – 16:00 (guichet : 08:00 – 15:00)",
      contactDepartment: "",
    }),
    validate: (r) => {
      if (!String(r.name ?? "").trim()) return "Le nom est obligatoire.";
      if (!String(r.id ?? "").trim()) return "L'identifiant (URL) est obligatoire.";
      return null;
    },
    fields: [
      { type: "text", key: "name", label: "Nom du service", required: true },
      { type: "text", key: "id", label: "Identifiant (URL)", placeholder: "ex. etat-civil" },
      { type: "textarea", key: "description", label: "Description", rows: 3 },
      { type: "textarea", key: "audience", label: "Public concerné", rows: 2 },
      { type: "lines", key: "requiredDocuments", label: "Pièces à fournir" },
      { type: "textarea", key: "cost", label: "Coût", rows: 2 },
      { type: "textarea", key: "timeline", label: "Délai", rows: 2 },
      { type: "text", key: "location", label: "Lieu" },
      { type: "text", key: "hours", label: "Horaires" },
      { type: "text", key: "contactDepartment", label: "Service contact" },
      { type: "image", key: "image", label: "Image du service", hint: "Illustration du service municipal" },
    ],
  };

  const demarchesConfig: CollectionConfig = {
    key: "demarches",
    singular: "démarche",
    titleKey: "title",
    subtitleKey: "department",
    fallback: demarches,
    makeNew: () => ({
      title: "",
      slug: "",
      summary: "",
      steps: [],
      requiredDocuments: [],
      cost: "",
      timeline: "",
      serviceId: "",
      phone: "",
      email: "",
      department: "",
      location: "",
    }),
    validate: (r) =>
      String(r.title ?? "").trim() ? null : "Le titre est obligatoire.",
    fields: [
      { type: "text", key: "title", label: "Titre", required: true, autoSlug: "slug" },
      { type: "text", key: "slug", label: "Slug (URL)" },
      { type: "textarea", key: "summary", label: "Résumé", rows: 3 },
      { type: "lines", key: "steps", label: "Étapes" },
      { type: "lines", key: "requiredDocuments", label: "Pièces à fournir" },
      { type: "textarea", key: "cost", label: "Coût", rows: 2 },
      { type: "textarea", key: "timeline", label: "Délai", rows: 2 },
      {
        type: "select",
        key: "serviceId",
        label: "Service lié",
        fromCollection: "services",
        valueKey: "id",
        labelKey: "name",
      },
      { type: "text", key: "phone", label: "Téléphone" },
      { type: "text", key: "email", label: "Email" },
      { type: "text", key: "department", label: "Service" },
      { type: "text", key: "location", label: "Lieu" },
      { type: "image", key: "image", label: "Image de la démarche", hint: "Illustration de la démarche" },
    ],
    sourceCollections: ["services"],
    sourcesFallback: { services },
  };

  const quartiersConfig: CollectionConfig = {
    key: "quartiers",
    singular: "quartier",
    titleKey: "name",
    subtitleKey: "slug",
    fallback: quartiers,
    makeNew: () => ({
      name: "",
      slug: "",
      description: "",
      image: "",
      population: "",
      superficie: "",
      phone: "",
      email: "",
      landmarks: [],
      infrastructure: "",
    }),
    validate: (r) =>
      String(r.name ?? "").trim() ? null : "Le nom du quartier est obligatoire.",
    fields: [
      { type: "text", key: "name", label: "Nom du quartier", required: true, autoSlug: "slug" },
      { type: "text", key: "slug", label: "Slug (URL)" },
      { type: "textarea", key: "description", label: "Description", rows: 4 },
      { type: "text", key: "population", label: "Population", placeholder: "ex. ≈ 5 200 habitants" },
      { type: "text", key: "superficie", label: "Superficie", placeholder: "ex. ≈ 0,8 km²" },
      { type: "image", key: "image", label: "Image du quartier", hint: "Photo du quartier sur le portail" },
      { type: "textarea", key: "infrastructure", label: "Équipements & infrastructures", rows: 3 },
      { type: "lines", key: "landmarks", label: "Lieux emblématiques (un par ligne)" },
      { type: "text", key: "phone", label: "Téléphone (point de contact)", placeholder: "+221 77 …" },
      { type: "text", key: "email", label: "Email (point de contact)" },
    ],
  };

  const conseillersConfig: CollectionConfig = {
    key: "conseillers",
    singular: "conseiller·ère",
    titleKey: "name",
    subtitleKey: "title",
    fallback: conseillers,
    makeNew: () => ({
      name: "",
      title: "",
      role: "Conseiller municipal",
      delegation: "",
      photo: "",
      phone: "",
      email: "",
      quartier: "",
      party: "",
      department: "",
      since: "",
      attributions: [],
      sortOrder: 0,
    }),
    validate: (r) =>
      String(r.name ?? "").trim() ? null : "Le nom du conseiller est obligatoire.",
    fields: [
      { type: "text", key: "name", label: "Nom complet", required: true },
      { type: "text", key: "title", label: "Fonction / titre" },
      { type: "text", key: "role", label: "Rôle" },
      { type: "text", key: "party", label: "Parti / Liste" },
      { type: "text", key: "quartier", label: "Quartier représenté" },
      { type: "text", key: "department", label: "Département / Commission" },
      { type: "text", key: "since", label: "En fonction depuis", placeholder: "ex. 2022" },
      { type: "text", key: "photo", label: "Photo (URL /images/…)", placeholder: "/images/…" },
      { type: "textarea", key: "delegation", label: "Bio / présentation", rows: 4 },
      { type: "lines", key: "attributions", label: "Attributions (une par ligne)" },
      { type: "text", key: "phone", label: "Téléphone", placeholder: "+221 77 …" },
      { type: "text", key: "email", label: "Email" },
      { type: "number", key: "sortOrder", label: "Ordre d'affichage", min: 0 },
    ],
  };

  const anciensMairesConfig: CollectionConfig = {
    key: "anciens_maires",
    singular: "ancien maire",
    titleKey: "name",
    subtitleKey: "debut",
    fallback: anciensMaires,
    makeNew: () => ({
      name: "",
      role: "Maire de Malika",
      photo: "",
      debut: "",
      fin: "",
      delegation: "",
      party: "",
      sortOrder: anciensMaires.length + 1,
    }),
    validate: (r) => {
      if (!String(r.name ?? "").trim()) return "Le nom de l'ancien maire est obligatoire.";
      if (!String(r.debut ?? "").trim()) return "La date de début de fonction est obligatoire.";
      return null;
    },
    fields: [
      { type: "text", key: "name", label: "Nom complet", required: true },
      { type: "text", key: "role", label: "Fonction", placeholder: "Maire de Malika" },
      { type: "text", key: "debut", label: "Début de fonction", placeholder: "ex. 1996" },
      { type: "text", key: "fin", label: "Fin de fonction", placeholder: "ex. 2002" },
      {
        type: "image",
        key: "photo",
        label: "Photo officielle",
        hint: "Portrait de l'ancien maire, affiché dans la rubrique Histoire",
      },
      { type: "text", key: "party", label: "Parti / liste", placeholder: "ex. Liste Malika" },
      {
        type: "textarea",
        key: "delegation",
        label: "Biographie / actions marquantes",
        rows: 4,
        hint: "Travaux et actions du mandat",
      },
      { type: "number", key: "sortOrder", label: "Ordre d'affichage", min: 0 },
    ],
  };

  const promosConfig: CollectionConfig = {
    key: "promos",
    singular: "bandeau",
    titleKey: "title",
    subtitleKey: "location",
    fallback: promos,
    makeNew: () => ({
      title: "",
      badge: "Événement phare",
      date: today(),
      dateLabel: "",
      location: "",
      organizer: "",
      description: "",
      image: "",
      link: "",
      linkLabel: "En savoir plus",
      sortOrder: promos.length + 1,
    }),
    validate: (r) => {
      if (!String(r.title ?? "").trim()) return "Le titre de l'événement est obligatoire.";
      return null;
    },
    fields: [
      { type: "text", key: "title", label: "Titre de l'événement", required: true },
      {
        type: "text",
        key: "badge",
        label: "Mention (badge)",
        placeholder: "Événement phare",
        hint: "Type de l'annonce. La mention « Publicité » est affichée automatiquement sur le bandeau.",
      },
      { type: "date", key: "date", label: "Date" },
      {
        type: "text",
        key: "dateLabel",
        label: "Libellé de date (si plusieurs jours)",
        placeholder: "ex. 12 – 14 juin 2026",
      },
      { type: "text", key: "location", label: "Lieu", placeholder: "ex. Place de la Mairie, Malika" },
      { type: "text", key: "organizer", label: "Organisateur", placeholder: "ex. Commune de Malika" },
      {
        type: "image",
        key: "image",
        label: "Visuel de l'événement",
        hint: "Image affichée dans le bandeau publicitaire de l'accueil",
      },
      { type: "textarea", key: "description", label: "Description", rows: 4 },
      {
        type: "text",
        key: "link",
        label: "Lien (URL)",
        placeholder: "ex. https://… ou /agenda",
        hint: "Lien vers la page de l'événement, la billetterie ou l'inscription",
      },
      { type: "text", key: "linkLabel", label: "Libellé du bouton", placeholder: "En savoir plus" },
      { type: "number", key: "sortOrder", label: "Ordre d'affichage", min: 0 },
    ],
  };

  const alertesConfig: CollectionConfig = {
    key: "alertes",
    singular: "alerte",
    titleKey: "title",
    subtitleKey: "type",
    fallback: alertes,
    makeNew: () => ({
      title: "",
      message: "",
      type: "IMPORTANT",
      date: today(),
      link: "",
      linkLabel: "En savoir plus",
      active: true,
    }),
    validate: (r) => {
      if (!String(r.title ?? "").trim()) return "Le titre de l'alerte est obligatoire.";
      if (!String(r.message ?? "").trim()) return "Le message de l'alerte est obligatoire.";
      return null;
    },
    fields: [
      { type: "text", key: "title", label: "Titre de l'alerte", required: true },
      {
        type: "textarea",
        key: "message",
        label: "Message",
        rows: 3,
        hint: "Texte court affiché dans la notification",
      },
      {
        type: "select",
        key: "type",
        label: "Niveau",
        options: ["URGENT", "IMPORTANT", "INFO"],
      },
      { type: "date", key: "date", label: "Date de publication" },
      {
        type: "text",
        key: "link",
        label: "Lien (URL)",
        placeholder: "ex. /actualites/alerte-inondation",
        hint: "Page de détail ou site externe",
      },
      { type: "text", key: "linkLabel", label: "Libellé du lien", placeholder: "En savoir plus" },
      {
        type: "boolean",
        key: "active",
        label: "Alerte active (poussée aux visiteurs)",
      },
    ],
  };

  return {
    actualites: articlesConfig,
    evenements: eventsConfig,
    projets: projetsConfig,
    documents: documentsConfig,
    services: servicesConfig,
    demarches: demarchesConfig,
    quartiers: quartiersConfig,
    anciensMaires: anciensMairesConfig,
    promos: promosConfig,
    alertes: alertesConfig,
    conseillers: conseillersConfig,
  };
}

const configs = buildConfigs();

export default function ContenusPage() {
  const [active, setActive] = useState<keyof typeof configs>("actualites");

  const tabs: { id: keyof typeof configs; label: string; icon: typeof IconDocument }[] = [
    { id: "actualites", label: "Actualités", icon: IconMegaphone },
    { id: "evenements", label: "Événements", icon: IconCalendar },
    { id: "projets", label: "Projets", icon: IconBriefcase },
    { id: "documents", label: "Documents", icon: IconDocument },
    { id: "services", label: "Services", icon: IconMap },
    { id: "demarches", label: "Démarches", icon: IconRepeat },
    { id: "quartiers", label: "Quartiers", icon: IconHome },
    { id: "anciensMaires", label: "Anciens maires", icon: IconHistory },
    { id: "promos", label: "Espace publicitaire", icon: IconStar },
    { id: "alertes", label: "Alertes", icon: IconAlertTriangle },
    { id: "conseillers", label: "Conseillers", icon: IconUsers },
  ];

  return (
    <div>
      <h1 className="text-2xl font-extrabold text-slate-900">Contenus</h1>
      <p className="mt-1 text-sm text-slate-500">
        Gérez ici les contenus du portail. Chaque modification est publiée immédiatement sur le
        site public.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className={`${radioButton} ${
              active === t.id
                ? "bg-primary text-white"
                : "bg-surface text-slate-600 hover:bg-slate-100"
            }`}
          >
            <t.icon className="h-4 w-4" /> {t.label}
          </button>
        ))}
      </div>

      <div className="mt-6">
        <CollectionEditor key={active} config={configs[active]} />
      </div>
    </div>
  );
}