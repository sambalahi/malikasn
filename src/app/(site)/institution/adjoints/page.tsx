import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { Alert } from "@/components/ui/alert";
import { Section } from "@/components/ui/section";
import { OfficialCard } from "@/components/institution/official-card";
import { adjoints } from "@/lib/data/institution";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "Les adjoints au Maire",
  description:
    "Les adjoints au Maire de Malika et leurs délégations : administration, urbanisme, affaires sociales, finances, culture.",
};

export default function AdjointsPage() {
  return (
    <>
      <PageHero
        title="Les adjoints au Maire"
        subtitle="Chaque adjoint pilote une délégation du Maire pour être plus proche de la population."
        crumbs={[{ label: "Institution", href: "/institution" }, { label: "Les adjoints au Maire" }]}
      />

      <section className="py-16">
        <div className="container-site">
          <Reveal>
            <Section
              label="L'équipe exécutive"
              title="Les adjoints et leurs délégations"
              subtitle="Les délégations ci-dessous reprennent les grands domaines de la vie communale. La répartition officielle sera confirmée par la municipalité."
            />
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {adjoints.map((a, i) => (
              <Reveal key={a.id} delay={i * 60}>
                <OfficialCard official={a} size="lg" />
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10">
            <div className="rounded-2xl border border-primary/20 bg-primary-50/60 p-6 sm:p-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <Badge tone="primary" className="shrink-0">
                  Bon à savoir
                </Badge>
                <p className="text-sm leading-relaxed text-slate-700">
                  Pour toute question relevant d&apos;une délégation, préparez votre demande depuis
                  la rubrique <strong>Mes démarches</strong> et précisez le domaine concerné.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal className="mt-6">
            <Alert variant="info">
              Les photographies et identités officielles des adjoints au Maire seront publiées par
              la municipalité. Les fiches sont prêtes à les accueillir dès réception des éléments.
            </Alert>
          </Reveal>
        </div>
      </section>
    </>
  );
}