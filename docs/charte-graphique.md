# Charte graphique — Portail de la Commune de Malika

Document de référence du design system du portail (malika.sn).
Toute nouvelle page ou tout nouveau composant doit s'y conformer.

---

## 1. Couleurs

### Couleurs de marque (fixes, jamais inversées par le thème sombre)

| Rôle | Token | Valeur | Usage |
|---|---|---|---|
| Bleu institutionnel | `primary` (DEFAULT) | `#004D80` | boutons principaux, bandeaux, en-têtes |
| Bleu action | `primary-600` / `primary-700` | `#006A9C` / `#005a86` | liens, textes actifs, survols |
| Bleu profond | `primary-800` / `primary-900` | `#004D80` / `#063a5e` | dégradés des blocs sombres |
| Orange de mise en avant | `accent` (DEFAULT) | `#D98C2B` | **décoratif** : halos, pastilles, dégradés sans texte |
| Orange profond (boutons) | `accent-600` | `#B45309` | fond portant du texte blanc — contraste 5,0:1 |
| Orange survol | `accent-800` | `#6A4010` | survol des boutons orange — contraste 8,9:1 |
| Orange texte | `accent-700` | `#8C5414` (clair) / `#E5A250` (sombre) | texte d'accent sur surface |
| Orange sur fond sombre | `accent-400` | `#EDA33C` | texte / icône d'accent sur bandeau bleu |
| Corail | `sunset` | `#E2725A` | troisième catégorie de contenu (événements) |
| Crème chaud | `sand` | `#F5F0E8` | fonds alternés du portail |

> **Règle d'or** : du texte blanc sur orange n'est lisible qu'avec `accent-600` (ou plus foncé).
> `accent` (vif) ne doit porter que des formes, halos ou icônes.

### Couleurs sémantiques (état d'un dossier, d'une alerte)

| Rôle | Token | Usage |
|---|---|---|
| Succès | `green` (emerald) | traité, validé, terminé |
| Attention | `amber` | en cours de validation, à surveiller |
| Alerte | `red` | rejet, urgence, incident |
| Neutre | `gray` (slate) | information secondaire, états vides |

> Les tons `purple`, `rose`, `sky`, `secondary` n'appartiennent **pas** à la charte : ils ont été retirés du design system.

### Thème clair / sombre

Les surfaces et les textes passent par des variables CSS (voir `src/app/globals.css`) :
`--c-bg`, `--c-surface`, `--c-slate-50…900`, `--c-primary-50/600/700`, `--c-accent-…`,
`--c-sunset-…`, `--c-sand-50`, `--c-emerald-…`, `--c-amber-…`, `--c-red-…`, `--c-sky-…`.

| Surface | Clair | Sombre |
|---|---|---|
| Fond de page | `#ffffff` | `#090e1a` |
| Cartes (`.card`) | `#ffffff` | `#151d30` |
| Sections alternées (`slate-50`) | `#f8fafc` | `#0d1321` |
| Texte courant | `#334155` | `#becbdC` |
| Titres | `#0f172a` | `#f8fafc` |
| Lien bleu | `#006A9C` | `#4ca6dc` |

Les fonds **toujours sombres** (pied de page, back-office, surcouches, bandeaux publicitaires)
utilisent la palette fixe `night` (`text-night-300`, `bg-night-950`) : leur contraste ne change
jamais avec le thème.

### Règle de nommage

- `text-primary` n'existe plus : utiliser `text-primary-600` (thématisable).
- `bg-white` n'existe plus pour les surfaces claires : utiliser `bg-surface`.
- `bg-white/xx` reste autorisé **uniquement** sur les fonds sombres (voile, verre dépoli).

---

## 2. Typographie

| Élément | Classe |
|---|---|
| Titre de page (hero) | `text-3xl sm:text-4xl lg:text-[2.75rem]` |
| Titre de section | `section-title` (`text-3xl sm:text-4xl lg:text-[2.75rem]`) |
| Sur-titre de section | `section-label` (majuscules, interlettrage large, bleu) |
| Sous-titre de section | `section-subtitle` (`text-lg`, `text-slate-500`) |
| Titre de carte | `text-lg font-bold text-slate-900` |
| Texte courant | `text-slate-600` / `text-slate-700` |
| Chapeau de page | `text-[17px] leading-relaxed` |

Polices : `system-ui` (aucune police externe, rendu instantané).

---

## 3. Rythme et espacements

| Élément | Valeur |
|---|---|
| Sections des pages internes | `py-16 lg:py-20` |
| Sections de l'accueil | `py-20 lg:py-24` |
| Conteneur | `container-site` (max 1280 px, gouttières 16/24/32 px) |
| Espacement entre blocs | `mt-10` à `mt-16` |
| Rayons | `rounded-xl` (boutons, champs), `rounded-2xl` (cartes), `rounded-3xl` (blocs licence) |

---

## 4. Composants

| Composant | Classe / fichier |
|---|---|
| Carte | `.card` (+ `.card-hover` si cliquable) |
| Bouton principal | `.btn-primary` |
| Bouton secondaire | `.btn-secondary` |
| Bouton tertiaire | `.btn-outline` |
| Bouton d'action (orange) | `.btn-accent` |
| Bouton sur fond sombre | `.btn-glass` |
| Grand bouton (hero) | `.btn-lg` |
| Badge | `<Badge tone="primary\|accent\|sunset\|gray\|green\|amber\|red" />` |
| Encadré d'information | `<Alert variant="info\|success\|warning\|error" />` |
| État vide | `<EmptyState />` |
| Bloc de titre de section | `<Section label title subtitle align />` |

Tous les boutons partagent le même survol (légère élévation + ombre).

---

## 5. Thème clair / sombre

- Le thème est appliqué sur `<html>` (classe `dark`) avant le premier rendu : **aucun clignotement**.
- Valeur par défaut : réglage du système (`prefers-color-scheme`).
- L'utilisateur peut basculer via le bouton soleil/lune de l'en-tête ; son choix est
  mémorisé (`localStorage`, clé `malika-theme`) et prime sur le système.
- `color-scheme` est déclaré sur `html` : les formulaires natifs et les barres de défilement
  s'adaptent automatiquement.

---

## 6. Accessibilité

- Contrastes : texte courant ≥ 4,5:1 dans les deux thèmes (audit WCAG AA vérifié sur
  l'ensemble des paires texte/fond de la charte).
- Le texte blanc n'est utilisé que sur `primary` (8,9:1), `accent-600` (5,0:1),
  `accent-800` (8,9:1) ou `sunset-800` — jamais sur l'orange vif.
- Focus toujours visible (`.focus-ring` ou `focus-visible:ring-2`).
- Lien d'évitement « Aller au contenu principal » en début de page.
- `prefers-reduced-motion` respecté : les animations sont désactivées.
- Éléments interactifs nommés (`aria-label`, `title`) : fermeture des fenêtres, thème, retour en haut.
- Les articles sont lus avec `prose-invert` en thème sombre (`.dark .prose-malika`).
