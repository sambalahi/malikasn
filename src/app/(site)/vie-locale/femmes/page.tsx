import { VieLocalePage } from "@/components/vielocale/vie-locale-page";

export default function FemmesPage() {
  return VieLocalePage({
    title: "Femmes",
    subtitle: "L'autonomisation des femmes au cœur de l'action municipale.",
    intro:
      "Programmes, formations, accompagnement et financement : la commune de Malika soutient les femmes dans leur épanouissement économique et social.",
    items: [
      { title: "Programmes d'autonomisation", desc: "Initiatives d'appui à l'autonomisation économique et sociale des femmes." },
      { title: "Formations", desc: "Formations professionnelles et développement de compétences pour les femmes." },
      { title: "Entrepreneuriat féminin", desc: "Accompagnement des femmes porteuses de projets et groupements." },
      { title: "Accès au financement", desc: "Information sur les dispositifs de financement et de microcrédit." },
      { title: "Maison de la Femme", desc: "Espace de ressources, d'information et d'écoute dédié aux femmes." },
      { title: "Événements et solidarité", desc: "Temps d'échange, sensibilisation et actions de solidarité." },
    ],
  });
}

export const metadata = {
  title: "Femmes",
  description: "L'espace Femmes de la commune de Malika : programmes, formations et entrepreneuriat.",
};