// =====================================================
// ESPACE PUBLICITAIRE — ÉVÉNEMENTS PHARES
// -----------------------------------------------------
// Bandeau promotionnel affiché sur la page d'accueil
// pour mettre en avant un événement majeur se déroulant
// à Malika (forum, jeux, salons, concerts, rencontres…),
// avec ou sans lien direct avec la commune.
//
// Les bandeaux sont publiés par la municipalité depuis le
// back-office (rubrique « Contenus » → « Espace publicitaire »).
// Tant qu'aucun bandeau n'est publié, l'espace reste
// invisible sur le site public.
// =====================================================

export interface Promo {
  /** Titre de l'événement. */
  title: string;
  /** Mention affichée en badge (ex. « Événement phare »). */
  badge?: string;
  /** Date de l'événement (AAAA-MM-JJ) — sert au tri et à l'affichage. */
  date?: string;
  /** Libellé de date libre pour les événements sur plusieurs jours. */
  dateLabel?: string;
  /** Lieu de l'événement. */
  location?: string;
  /** Organisateur de l'événement. */
  organizer?: string;
  /** Description de l'événement. */
  description?: string;
  /** Visuel de l'événement : chemin local (/images/…, /uploads/…). */
  image?: string;
  /** Lien de redirection (interne ou externe). */
  link?: string;
  /** Libellé du bouton d'appel à l'action. */
  linkLabel?: string;
  /** Ordre d'affichage : le premier est mis en avant. */
  sortOrder?: number;
}

/**
 * Bandeaux publiés par défaut.
 * La collection reste vide tant que la municipalité n'a pas
 * publié d'événement depuis le back-office.
 */
export const promos: Promo[] = [];

/** Bandeau mis en avant : le premier de la liste triée. */
export function pickPromo(list: Promo[]): Promo | undefined {
  return [...list]
    .filter((p) => Boolean((p.title ?? "").trim()))
    .sort((a, b) => {
      const order = (a.sortOrder ?? 0) - (b.sortOrder ?? 0);
      if (order !== 0) return order;
      return (a.date ?? "").localeCompare(b.date ?? "");
    })[0];
}

/**
 * Clé de mémorisation propre à l'annonce (choix du visiteur).
 * Une annonce publiée ultérieurement dispose d'une autre clé :
 * elle réapparaît donc pour tout le monde.
 */
export function promoStorageKey(promo: Promo): string {
  const signature = `${promo.title}-${promo.date ?? ""}`
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return `malika:annonce:${signature}`;
}
