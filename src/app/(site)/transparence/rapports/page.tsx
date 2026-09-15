import { DocCategoryPage } from "@/components/transparency/doc-category-page";

export const revalidate = 60;

export default function RapportsPage() {
  return (
    <DocCategoryPage
      title="Rapports"
      subtitle="Rapports d'activités, rapports de commissions et documents de gestion de la commune de Malika."
      category="Rapports"
    />
  );
}

export const metadata = {
  title: "Rapports",
  description: "Les rapports de gestion et d'activités de la commune de Malika.",
};