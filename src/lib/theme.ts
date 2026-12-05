// =====================================================
// THÈME CLAIR / SOMBRE — LOGIQUE MÉTIER
// -----------------------------------------------------
// Fonctions pures, utilisées par le sélecteur de thème
// (composant client) et par le script inline appliqué
// avant le premier rendu.
//
//   · « system » : suit le réglage du système
//   · « light »  : thème clair forcé
//   · « dark »   : thème sombre forcé
// =====================================================

export type ThemeChoix = "system" | "light" | "dark";

export const CLE_THEME = "malika-theme";

/** Le thème sombre est-il actif pour ce choix et ce réglage système ? */
export function themeSombre(choix: ThemeChoix, systemeSombre: boolean): boolean {
  if (choix === "dark") return true;
  if (choix === "light") return false;
  return systemeSombre;
}

/** Choix suivant lorsqu'on clique sur le bouton (bascule clair ↔ sombre). */
export function themeSuivant(choix: ThemeChoix): ThemeChoix {
  return choix === "dark" ? "light" : "dark";
}

/** Le choix enregistré est-il valide ? */
export function choixValide(valeur: unknown): valeur is ThemeChoix {
  return valeur === "system" || valeur === "light" || valeur === "dark";
}

/** Attributs appliqués à la racine du document pour ce thème. */
export function attributsRacine(choix: ThemeChoix, systemeSombre: boolean) {
  const sombre = themeSombre(choix, systemeSombre);
  return {
    className: sombre ? "dark" : "",
    dataTheme: sombre ? "dark" : "light",
  };
}
