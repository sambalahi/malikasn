import type { MetadataRoute } from "next";
import { services as fallbackServices } from "@/lib/data/services";
import { articles as fallbackArticles } from "@/lib/data/articles";
import { projets as fallbackProjets } from "@/lib/data/projets";
import { demarches as fallbackDemarches } from "@/lib/data/demarches";
import { type OrgNode } from "@/lib/data/organigramme";
import { getOrgTree } from "@/lib/data/organigramme-store";
import { getCollection } from "@/lib/data/site-store";

export const dynamic = "force-dynamic";

const baseUrl = "https://malika.sn";

function orgSlugs(node: OrgNode): string[] {
  return [node.slug, ...node.children.flatMap((c) => orgSlugs(c))];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [tree, services, demarches, articles, projets] = await Promise.all([
    getOrgTree(),
    getCollection("services", fallbackServices),
    getCollection("demarches", fallbackDemarches),
    getCollection("articles", fallbackArticles),
    getCollection("projets", fallbackProjets),
  ]);
  const staticPages = [
    "",
    "/la-commune",
    "/la-commune/mot-du-maire",
    "/la-commune/histoire",
    "/la-commune/chiffres-cles",
    "/la-commune/geographie",
    "/la-commune/quartiers",
    "/institution",
    "/institution/maire",
    "/institution/conseil-municipal",
    "/institution/services",
    "/institution/organigramme",
    "/services",
    "/demarches",
    "/mes-demarches",
    "/signalement",
    "/actualites",
    "/agenda",
    "/projets",
    "/transparence",
    "/transparence/budget",
    "/transparence/deliberations",
    "/transparence/arretes",
    "/transparence/marches-publics",
    "/transparence/rapports",
    "/transparence/documents",
    "/vie-locale",
    "/vie-locale/jeunesse",
    "/vie-locale/femmes",
    "/vie-locale/sport",
    "/vie-locale/culture",
    "/vie-locale/environnement",
    "/vie-locale/economie",
    "/decouvrir-malika",
    "/entreprises",
    "/contact",
    "/mentions-legales",
    "/politique-de-confidentialite",
    "/politique-cookies",
    "/accessibilite",
    "/plan-du-site",
    "/mes-demarches/suivi",
    "/signalement/suivi",
  ];

  return [
    ...staticPages.map((p) => ({
      url: `${baseUrl}${p}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: p === "" ? 1 : 0.7,
    })),
    ...services.map((s) => ({
      url: `${baseUrl}/services/${s.id}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...demarches.map((d) => ({
      url: `${baseUrl}/demarches/${d.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...articles.map((a) => ({
      url: `${baseUrl}/actualites/${a.slug}`,
      lastModified: new Date(a.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...projets.map((p) => ({
      url: `${baseUrl}/projets/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...orgSlugs(tree).map((slug) => ({
      url: `${baseUrl}/institution/organigramme/fiche-de-poste/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}