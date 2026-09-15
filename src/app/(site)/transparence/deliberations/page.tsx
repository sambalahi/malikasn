import { DocCategoryPage } from "@/components/transparency/doc-category-page";

export const revalidate = 60;

export default function DeliberationsPage() {
  return (
    <DocCategoryPage
      title="Délibérations"
      subtitle="Les délibérations du Conseil municipal de Malika : budget, taxes, projets, actes."
      category="Délibérations"
    />
  );
}

export const metadata = {
  title: "Délibérations",
  description: "Les délibérations du Conseil municipal de la commune de Malika.",
};