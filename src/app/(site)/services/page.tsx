import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { Section } from "@/components/ui/section";
import { ServiceCard } from "@/components/widgets/service-card";
import { services as fallbackServices } from "@/lib/data/services";
import { demarches as fallbackDemarches } from "@/lib/data/demarches";
import { getCollection } from "@/lib/data/site-store";
import { Badge } from "@/components/ui/badge";
import { IconArrowRight, IconSearch, IconUserCheck } from "@/components/icons";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Services aux citoyens",
  description:
    "Les services de la mairie de Malika : état civil, urbanisme, fiscalité, voirie, marchés, l'ensemble des démarches municipales.",
};

export default async function ServicesPage() {
  const [services, demarches] = await Promise.all([
    getCollection("services", fallbackServices),
    getCollection("demarches", fallbackDemarches),
  ]);
  const popularServiceIds = ["etat-civil", "urbanisme", "fiscalite", "voirie"];

  return (
    <>
      <PageHero
        title="Services aux citoyens"
        subtitle="État civil, urbanisme, fiscalité, voirie… retrouvez l'ensemble des services de la mairie et le détail de chaque démarche."
        crumbs={[{ label: "Services" }]}
      >
        <span className="badge badge-accent">Nouveau : démarches disponibles en ligne</span>
      </PageHero>

      <section className="py-16">
        <div className="container-site">
          <Reveal>
            <Section label="Les plus consultés" title="Services populaires" align="left" />
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {popularServiceIds.map((id, i) => {
              const s = services.find((x) => x.id === id);
              if (!s) return null;
              return (
                <Reveal key={id} delay={i * 70}>
                  <ServiceCard slug={id} name={s.name} description={s.description} />
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="container-site">
          <Reveal>
            <Section label="Tous les services" title="L'annuaire des services municipaux" align="left" />
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.id} delay={Math.min(i * 40, 300)}>
                <ServiceCard slug={s.id} name={s.name} description={s.description} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-site">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-primary-700 p-10 text-white lg:p-14">
            <div className="grid items-center gap-8 lg:grid-cols-[1.5fr_1fr]">
              <Reveal>
                <h2 className="text-3xl font-extrabold tracking-tight">
                  Vous ne savez pas quelle démarche effectuer ?
                </h2>
                <p className="mt-3 max-w-xl leading-relaxed text-primary-100">
                  Utilisez le moteur de démarches pour identifier la procédure adaptée à votre
                  situation, ou contactez l&apos;assistant municipal Malika.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link href="/demarches" className="btn bg-accent text-white hover:bg-accent-600">
                    <IconSearch className="h-4 w-4" />
                    Trouver une démarche
                  </Link>
                  <a href="/contact" className="btn border border-white/30 bg-white/10 text-white hover:bg-white/20">
                    Contacter la mairie
                  </a>
                </div>
              </Reveal>
              <Reveal delay={120}>
                <div className="rounded-2xl bg-white/10 p-6 backdrop-blur">
                  <h3 className="font-bold">Démarches en ligne disponibles</h3>
                  <ul className="mt-4 space-y-2.5">
                    {demarches.slice(0, 4).map((d) => (
                      <li key={d.slug}>
                        <Link
                          href={`/demarches/${d.slug}`}
                          className="flex items-center justify-between rounded-lg bg-white/10 px-3.5 py-2.5 text-sm transition-colors hover:bg-white/20"
                        >
                          <span className="flex items-center gap-2.5">
                            <IconUserCheck className="h-4 w-4 text-accent" />
                            {d.title}
                          </span>
                          <IconArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href="/demarches" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-white hover:underline">
                    Toutes les démarches
                    <IconArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}