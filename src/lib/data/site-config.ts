import { coordonnees } from "./commune";

export interface NetworkLink {
  label: string;
  url: string;
}

export interface SiteConfig {
  nom: string;
  slogan: string;
  descriptionShort: string;
  adresse: string;
  adresse2: string;
  telephone: string[];
  email: string;
  emailProcedures: string;
  horaires: string;
  reseaux: NetworkLink[];
  heroImage?: string;
}

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  nom: "Commune de Malika",
  slogan: "Malika, au service de la population",
  descriptionShort:
    "Portail officiel de la Commune de Malika — une commune moderne, accessible et transparente, au service de sa population.",
  adresse: coordonnees.adresse,
  adresse2: coordonnees.adresse2,
  telephone: [...coordonnees.telephone],
  email: coordonnees.email,
  emailProcedures: coordonnees.emailProcedures,
  horaires: coordonnees.horaires,
  reseaux: [
    { label: "Facebook", url: "" },
    { label: "Instagram", url: "" },
    { label: "YouTube", url: "" },
  ],
  heroImage: "/images/hero-ville.jpg",
};