import { DocCategoryPage } from "@/components/transparency/doc-category-page";

export const revalidate = 60;

export default function ArretesPage() {
  return (
    <DocCategoryPage
      title="Arrêtés"
      subtitle="Les arrêtés municipaux de la commune de Malika."
      category="Arrêtés"
    />
  );
}

export const metadata = {
  title: "Arrêtés",
  description: "Les arrêtés du Maire de la commune de Malika.",
};