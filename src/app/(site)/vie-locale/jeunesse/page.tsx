import { VieLocalePage } from "@/components/vielocale/vie-locale-page";

export default function JeunessePage() {
  return VieLocalePage({
    title: "Jeunesse",
    subtitle: "La jeunesse, priorité de la commune de Malika.",
    intro:
      "Formations, emploi, entrepreneuriat, sport, culture et engagement : la commune accompagne la jeunesse dans ses projets et son épanouissement.",
    items: [
      { title: "Formations professionnelles", desc: "Programmes de formation et d'insertion professionnelle des jeunes de Malika." },
      { title: "Emploi et insertion", desc: "Accompagnement vers l'emploi et les opportunités du territoire." },
      { title: "Entrepreneuriat jeune", desc: "Soutien aux jeunes porteurs de projets et à la création d'activités." },
      { title: "Sport", desc: "Activités sportives, tournois et équipements pour la jeunesse." },
      { title: "Culture et expression", desc: "Espace d'expression artistique et culturelle des jeunes." },
      { title: "Engagement citoyen", desc: "Participation des jeunes à la vie locale et aux actions communautaires." },
    ],
  });
}

export const metadata = {
  title: "Jeunesse",
  description: "La jeunesse de Malika : formations, emploi, entrepreneuriat, sport et culture.",
};