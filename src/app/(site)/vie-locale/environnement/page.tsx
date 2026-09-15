import { VieLocalePage } from "@/components/vielocale/vie-locale-page";

export default function EnvironnementPage() {
  return VieLocalePage({
    title: "Environnement",
    subtitle: "Protéger et valoriser le cadre de vie de Malika.",
    intro:
      "Propreté, assainissement, littoral et espaces naturels : la commune agit pour un environnement sain au service des habitants.",
    items: [
      { title: "Propreté et salubrité", desc: "Nettoiement, collecte et campagnes de sensibilisation." },
      { title: "Assainissement", desc: "Prévention des inondations et gestion des eaux." },
      { title: "Littoral et plage", desc: "Protection et valorisation du littoral de Malika." },
      { title: "Espaces verts", desc: "Aménagements végétalisés et espaces naturels de la commune." },
      { title: "Éducation environnementale", desc: "Actions de sensibilisation auprès des écoles et des habitants." },
      { title: "Signalements", desc: "Signaler un problème environnemental dans votre quartier." },
    ],
  });
}

export const metadata = {
  title: "Environnement",
  description: "L'environnement à Malika : propreté, assainissement, littoral et espaces naturels.",
};