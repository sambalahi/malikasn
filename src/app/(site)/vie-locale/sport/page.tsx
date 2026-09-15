import { VieLocalePage } from "@/components/vielocale/vie-locale-page";

export default function SportPage() {
  return VieLocalePage({
    title: "Sport",
    subtitle: "Le sport, vecteur de cohésion sociale à Malika.",
    intro:
      "Clubs, tournois, équipements et activités : la commune encourage la pratique sportive pour toutes et tous.",
    items: [
      { title: "Clubs et associations sportives", desc: "Le tissu associatif sportif de la commune et ses équipes." },
      { title: "Équipements sportifs", desc: "Terrains et infrastructures : réservation et accès." },
      { title: "Tournois inter-quartiers", desc: "Les rencontres sportives qui rassemblent les quartiers." },
      { title: "Sport scolaire et jeunes", desc: "Activités sportives pour les élèves et les jeunes." },
      { title: "Sport féminin", desc: "Promouvoir la pratique sportive féminine dans la commune." },
    ],
  });
}

export const metadata = {
  title: "Sport",
  description: "Le sport à Malika : clubs, équipements sportifs, tournois inter-quartiers.",
};