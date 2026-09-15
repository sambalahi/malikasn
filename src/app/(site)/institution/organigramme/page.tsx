import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { Section } from "@/components/ui/section";
import { OrgChartTree } from "@/components/institution/org-chart-tree";
import { getOrgTree } from "@/lib/data/organigramme-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Organigramme",
  description:
    "Organigramme administratif interactif de la commune de Malika : du Maire aux services, en passant par le Secrétariat Général et les directions.",
};

export default async function OrganigrammePage() {
  const tree = await getOrgTree();

  return (
    <>
      <PageHero
        title="Organigramme"
        subtitle="L'organisation administrative de la municipalité de Malika : du Conseil municipal jusqu'aux services de terrain."
        crumbs={[{ label: "Institution", href: "/institution" }, { label: "Organigramme" }]}
      />

      <section className="py-16">
        <div className="container-site">
          <Reveal>
            <Section
              label="Structure administrative"
              title="Du Maire aux services de terrain"
              subtitle="Cliquez sur chaque case pour accéder à la fiche de poste. Utilisez les boutons pour développer ou réduire l'arborescence."
            />
          </Reveal>

          <Reveal>
            <OrgChartTree initialTree={tree} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
