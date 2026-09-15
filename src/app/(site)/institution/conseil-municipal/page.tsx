import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { Alert } from "@/components/ui/alert";
import { Section } from "@/components/ui/section";
import { OfficialCard } from "@/components/institution/official-card";
import { conseillers as fallbackConseillers, commissions } from "@/lib/data/institution";
import { getCollection } from "@/lib/data/site-store";
import { Badge } from "@/components/ui/badge";
import { IconCheckCircle } from "@/components/icons";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Conseil municipal",
  description:
    "Le Conseil municipal de Malika : ses élus, ses commissions, ses missions et ses sessions.",
};

export default async function ConseilMunicipalPage() {
  const conseillers = await getCollection("conseillers", fallbackConseillers);
  return (
    <>
      <PageHero
        title="Conseil municipal"
        subtitle="L'assemblée délibérante de la commune de Malika."
        crumbs={[{ label: "Institution", href: "/institution" }, { label: "Conseil municipal" }]}
      />

      <section className="py-16">
        <div className="container-site">
          <Reveal>
            <Section
              label="Les élus"
              title="Les conseillers municipaux"
              subtitle="Le Conseil rassemble les conseillers municipaux élus pour débattre et décider de la vie locale."
            />
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {conseillers.map((c, i) => (
              <Reveal key={c.id} delay={i * 40}>
                <OfficialCard official={c} size="sm" />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-16">
            <Section
              label="Commissions"
              title="Les commissions du Conseil"
              subtitle="Des commissions permanentes préparent les travaux du Conseil sur chaque grand sujet de la vie locale."
              align="left"
            />
          </Reveal>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {commissions.map((c, i) => (
              <Reveal key={c.name} delay={i * 60}>
                <div className="card h-full p-6">
                  <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent-50 text-accent-600">
                    <IconCheckCircle className="h-5 w-5" />
                  </span>
                  <h3 className="font-bold text-slate-900">{c.name}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{c.domain}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12">
            <div className="rounded-2xl border border-primary/20 bg-primary-50/60 p-6 sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <Badge tone="primary">Sessions publiques</Badge>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-700">
                    Les sessions du Conseil et leurs comptes-rendus sont annoncés dans l&apos;agenda
                    municipal et publiés dans la rubrique Transparence.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a href="/agenda" className="btn-secondary text-sm">Voir l&apos;agenda</a>
                  <a href="/transparence/deliberations" className="btn-secondary text-sm">
                    Voir les délibérations
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="mt-6">
            <Alert variant="info">
              La liste nominative et photographiée des élus sera publiée par la municipalité
              (fichier officiel du Conseil municipal).
            </Alert>
          </Reveal>
        </div>
      </section>
    </>
  );
}