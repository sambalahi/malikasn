// =====================================================
// ALERTES ET QUESTIONS URGENTES
// -----------------------------------------------------
// Messages d'alerte publiés par la municipalité (inondation,
// campagne de vaccination, échéance d'inscription, question
// urgente…) et poussés aux visiteurs sous forme de
// notification.
//
// Les alertes sont gérées depuis le back-office
// (rubrique « Contenus » → « Alertes »).
// =====================================================

export type AlerteType = "URGENT" | "IMPORTANT" | "INFO";

export interface Alerte {
  /** Titre de l'alerte. */
  title: string;
  /** Message affiché sous le titre. */
  message: string;
  /** Niveau d'importance : URGENT, IMPORTANT ou INFO. */
  type: AlerteType;
  /** Lien de redirection (interne ou externe). */
  link?: string;
  /** Libellé du lien. */
  linkLabel?: string;
  /** Date de publication (AAAA-MM-JJ) — sert au tri. */
  date?: string;
  /** Alerte active (une alerte désactivée n'est plus poussée). */
  active?: boolean;
}

/** Alertes publiées par défaut : la collection démarre vide. */
export const alertes: Alerte[] = [];

/** Alerte à pousser : la plus récente parmi les alertes actives. */
export function pickAlerte(list: Alerte[]): Alerte | undefined {
  return [...list]
    .filter((a) => a.active !== false && Boolean((a.title ?? "").trim()))
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))[0];
}

/** Signature stable d'une alerte (mémorisation côté visiteur). */
export function alerteSignature(alerte: Alerte): string {
  const signature = `${alerte.title}-${alerte.date ?? ""}`
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  return `malika:alerte:${signature}`;
}
