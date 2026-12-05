import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { SearchResults } from "@/components/search/search-results";

export const metadata: Metadata = {
  title: "Recherche",
  description:
    "Rechercher sur l'ensemble du portail : services, démarches, actualités, projets, documents…",
};

export default async function RecherchePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  return (
    <>
      <PageHero
        title="Recherche"
        subtitle="Rechercher sur l'ensemble du portail : services, démarches, actualités, projets, documents…"
        crumbs={[{ label: "Recherche" }]}
      />
      <section className="py-16 lg:py-20">
        <SearchResults initialQuery={q ?? ""} />
      </section>
    </>
  );
}