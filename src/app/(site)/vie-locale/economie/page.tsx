import { VieLocalePage } from "@/components/vielocale/vie-locale-page";

export default function EconomiePage() {
  return VieLocalePage({
    title: "Économie locale",
    subtitle: "Valoriser le potentiel économique de Malika.",
    intro:
      "Marchés, commerce de proximité, entrepreneuriat et emploi : la commune soutient les acteurs économiques du territoire.",
    items: [
      { title: "Marchés et commerçants", desc: "Les marchés de la commune et les conditions d'exploitation." },
      { title: "Entrepreneuriat", desc: "Appui aux porteurs de projets et à la création d'activités." },
      { title: "Emploi local", desc: "Opportunités et accompagnement vers l'emploi de proximité." },
      { title: "Artisanat", desc: "Les métiers artisanaux et savoir-faire de Malika." },
      { title: "Espace entreprises", desc: "Les services et démarches dédiés aux professionnels." },
    ],
  });
}

export const metadata = {
  title: "Économie locale",
  description: "L'économie locale de Malika : marchés, entrepreneuriat et commerçants.",
};