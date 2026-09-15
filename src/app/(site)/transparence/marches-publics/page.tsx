import { DocCategoryPage } from "@/components/transparency/doc-category-page";

export const revalidate = 60;

export default function MarchesPublicsPage() {
  return (
    <DocCategoryPage
      title="Marchés publics"
      subtitle="Avis, appels d'offres, attributions et rapports des commissions concernant les marchés publics de la commune."
      category="Marchés publics"
    />
  );
}

export const metadata = {
  title: "Marchés publics",
  description: "Les marchés publics de la commune de Malika : avis et attributions.",
};