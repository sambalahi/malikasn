import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { demarches as fallbackDemarches } from "@/lib/data/demarches";
import { getCollection } from "@/lib/data/site-store";
import { Alert } from "@/components/ui/alert";
import { NoticeDemarche } from "@/components/widgets/notice-demarche";
import { IconArrowRight, IconCheck, IconClock, IconDocument, IconMail, IconMapPin, IconMoney, IconPhone } from "@/components/icons";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const demarches = await getCollection("demarches", fallbackDemarches);
  const d = demarches.find((x) => x.slug === slug);
  return {
    title: d?.title ?? "Démarche",
    description: d?.summary,
  };
}

export default async function DemarcheDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const demarches = await getCollection("demarches", fallbackDemarches);
  const d = demarches.find((x) => x.slug === slug);
  if (!d) notFound();

  return (
    <>
      <PageHero
        title={d.title}
        subtitle={d.summary}
        crumbs={[{ label: "Mes démarches", href: "/demarches" }, { label: d.title }]}
        icon={<IconDocument className="h-10 w-10" />}
      />

      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_340px]">
          <div>
            <Reveal>
              <h2 className="mb-6 text-2xl font-extrabold text-slate-900">Étapes de la démarche</h2>
              <ol className="space-y-0">
                {(d.steps ?? []).map((step, i) => (
                  <li key={i} className="relative flex gap-4 pb-8 last:pb-0">
                    {i < d.steps.length - 1 && (
                      <span className="absolute left-[19px] top-10 h-full w-px bg-slate-200" />
                    )}
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-primary-50 font-bold text-primary-600">
                      {i + 1}
                    </span>
                    <div className="pt-2">
                      <p className="leading-relaxed text-slate-700">{step}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal className="mt-8">
              <h2 className="mb-4 text-xl font-extrabold text-slate-900">Pièces à fournir</h2>
              <ul className="space-y-2.5">
                {(d.requiredDocuments ?? []).map((doc) => (
                  <li key={doc} className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                    <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    {doc}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-8">
              <Alert variant="info" title="Note">
                Les pièces exactes et leur validité sont confirmées par le service{" "}
                <strong>{d.department}</strong>. Cette fiche pourra évoluer avec la publication
                officielle des procédures.
              </Alert>
            </Reveal>
          </div>

          <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={100}>
              <div className="card p-6">
                <h2 className="font-bold text-slate-900">Fiche rapide</h2>
                <dl className="mt-4 space-y-4 text-sm">
                  <div>
                    <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                      <IconMoney className="h-4 w-4" /> Coût
                    </dt>
                    <dd className="mt-1 text-slate-700">{d.cost}</dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                      <IconClock className="h-4 w-4" /> Délais
                    </dt>
                    <dd className="mt-1 text-slate-700">{d.timeline}</dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                      <IconMapPin className="h-4 w-4" /> Adresse
                    </dt>
                    <dd className="mt-1 text-slate-700">{d.location}</dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                      <IconPhone className="h-4 w-4" /> Téléphone
                    </dt>
                    <dd className="mt-1 text-slate-700">{d.phone}</dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                      <IconMail className="h-4 w-4" /> Email
                    </dt>
                    <dd className="mt-1 text-slate-700">{d.email}</dd>
                  </div>
                </dl>
              </div>
            </Reveal>
            <Reveal delay={150}>
              <Link href={"/mes-demarches?service=" + d.serviceId} className="btn-primary w-full">
                Préparer ma demande
                <IconArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/mes-demarches/suivi" className="btn-outline mt-3 w-full">
                Suivre une demande déposée
              </Link>
            </Reveal>
          </aside>
        </div>
      </section>

      <NoticeDemarche demarche={d} showForm />
    </>
  );
}