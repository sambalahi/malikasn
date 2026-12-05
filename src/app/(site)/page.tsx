import { Hero } from "@/components/home/hero";
import { ServicesSection } from "@/components/home/services-section";
import { NewsSection } from "@/components/home/news-section";
import { AgendaSection } from "@/components/home/agenda-section";
import { ProjectsSection } from "@/components/home/projects-section";
import { MaireSection } from "@/components/home/maire-section";
import { DocumentsSection } from "@/components/home/documents-section";
import { CtaSection } from "@/components/home/cta-section";
import { services as fallbackServices } from "@/lib/data/services";
import { demarches as fallbackDemarches } from "@/lib/data/demarches";
import { articles as fallbackArticles } from "@/lib/data/articles";
import { events as fallbackEvents } from "@/lib/data/events";
import { projets as fallbackProjets } from "@/lib/data/projets";
import { documents as fallbackDocuments } from "@/lib/data/documents";
import { getCachedSiteConfig, getCollection } from "@/lib/data/site-store";

export const revalidate = 60;

function withFallback<T>(items: T[], fallback: T[]): T[] {
  return items.length > 0 ? items : fallback;
}

export default async function SitePage() {
  const [services, demarches, articles, events, projets, documents, cfg] =
    await Promise.all([
      getCollection("services", fallbackServices),
      getCollection("demarches", fallbackDemarches),
      getCollection("articles", fallbackArticles),
      getCollection("events", fallbackEvents),
      getCollection("projets", fallbackProjets),
      getCollection("documents", fallbackDocuments),
      getCachedSiteConfig(),
    ]);

  const safeServices = withFallback(services, fallbackServices);
  const safeDemarches = withFallback(demarches, fallbackDemarches);
  const safeArticles = withFallback(articles, fallbackArticles);
  const safeEvents = withFallback(events, fallbackEvents);
  const safeProjets = withFallback(projets, fallbackProjets);
  const safeDocuments = withFallback(documents, fallbackDocuments);

  return (
    <main className="min-h-screen bg-surface text-slate-700">
      <Hero heroImage={cfg.heroImage} />
      <ServicesSection services={safeServices} demarches={safeDemarches} />
      <NewsSection articles={safeArticles} />
      <AgendaSection events={safeEvents} />
      <ProjectsSection projets={safeProjets} />
      <MaireSection />
      <DocumentsSection documents={safeDocuments} />
      <CtaSection />
    </main>
  );
}
