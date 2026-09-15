import { VieLocalePage } from "@/components/vielocale/vie-locale-page";

export default function CulturePage() {
  return VieLocalePage({
    title: "Culture",
    subtitle: "La culture, expression de l'identité de Malika.",
    intro:
      "Artistes, patrimoine, événements et espaces culturels : la commune soutient la création et valorise son patrimoine local.",
    items: [
      { title: "Artistes et créateurs", desc: "Les talents culturels de la commune et leur accompagnement." },
      { title: "Événements culturels", desc: "Fêtes, spectacles, cérémonies et animations de quartier." },
      { title: "Patrimoine local", desc: "Le patrimoine matériel et immatériel de Malika." },
      { title: "Espaces culturels", desc: "Salles et lieux d'expression culturelle de la commune." },
      { title: "Découvrir Malika", desc: "Gastronomie, traditions et richesse du territoire." },
    ],
  });
}

export const metadata = {
  title: "Culture",
  description: "La culture à Malika : artistes, patrimoine, événements et espaces culturels.",
};