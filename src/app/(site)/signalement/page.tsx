import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { SignalementForm } from "@/components/citizen/signalement-form";
import { IconArrowRight, IconSearch } from "@/components/icons";

export const metadata: Metadata = {
  title: "Signaler un problème",
  description:
    "Signalez un problème dans la commune de Malika : éclairage public, voirie, déchets, assainissement et plus. Suivez le traitement de votre signalement.",
};

const statusSteps = [
  { label: "Signalement reçu" },
  { label: "En cours d'analyse" },
  { label: "Transmis au service" },
  { label: "En intervention" },
  { label: "Résolu" },
];

export default function SignalementPage() {
  return (
    <>
      <PageHero
        title="Signaler un problème"
        subtitle="Aidez-nous à améliorer le cadre de vie : signalez un problème constaté dans votre quartier."
        crumbs={[{ label: "Signaler un problème" }]}
      />

      <section className="py-14">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_360px]">
          <Reveal>
            <SignalementForm />
          </Reveal>
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={100}>
              <div className="card p-6">
                <h2 className="font-bold text-slate-900">Comment votre signalement est traité ?</h2>
                <ol className="mt-4 space-y-0">
                  {statusSteps.map((s, i) => (
                    <li key={s.label} className="relative flex gap-3 pb-4 last:pb-0">
                      {i < statusSteps.length - 1 && (
                        <span className="absolute left-[13px] top-7 h-full w-px bg-slate-200" />
                      )}
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-50 text-xs font-bold text-primary">
                        {i + 1}
                      </span>
                      <span className="pt-1 text-sm font-medium text-slate-700">{s.label}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
            <Reveal delay={140}>
              <div className="card p-6">
                <h2 className="font-bold text-slate-900">Suivre mon signalement</h2>
                <p className="mt-2 text-sm text-slate-500">
                  Avec votre numéro de signalement, consultez l&apos;avancement du traitement.
                </p>
                <Link href="/signalement/suivi" className="btn-secondary mt-4 w-full text-sm">
                  <IconSearch className="h-4 w-4" />
                  Suivre un signalement
                </Link>
              </div>
            </Reveal>
            <Reveal delay={180}>
              <div className="card bg-primary p-6 text-white">
                <h2 className="font-bold">Urgence ?</h2>
                <p className="mt-2 text-sm text-primary-100">
                  En cas de danger immédiat (personnes ou biens), appelez les services d&apos;urgence
                  compétents. Ce portail ne remplace pas les numéros d&apos;urgence.
                </p>
                <a href="/contact" className="btn mt-4 w-full bg-white text-primary hover:bg-slate-50">
                  Contacter la mairie
                </a>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}