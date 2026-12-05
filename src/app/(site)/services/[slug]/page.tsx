import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { Accordion } from "@/components/ui/accordion";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { services as fallbackServices } from "@/lib/data/services";
import { demarches as fallbackDemarches } from "@/lib/data/demarches";
import { getCollection } from "@/lib/data/site-store";
import { coordonnees } from "@/lib/data/commune";
import { serviceIcons } from "@/components/widgets/service-card";
import {
  IconClock,
  IconDocument,
  IconDownload,
  IconMail,
  IconMapPin,
  IconMoney,
  IconPhone,
  IconUsers,
} from "@/components/icons";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const services = await getCollection("services", fallbackServices);
  const service = services.find((s) => s.id === slug);
  if (!service) return { title: "Service introuvable" };
  return {
    title: service.name,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [services, demarches] = await Promise.all([
    getCollection("services", fallbackServices),
    getCollection("demarches", fallbackDemarches),
  ]);
  const service = services.find((s) => s.id === slug);
  if (!service) notFound();

  const Icon = serviceIcons[service.id] ?? serviceIcons.autres;

  const cardInfos = [
    {
      icon: IconUsers,
      label: "Qui peut effectuer la démarche ?",
      value: service.audience,
    },
    {
      icon: IconMoney,
      label: "Coût",
      value: service.cost,
    },
    {
      icon: IconClock,
      label: "Délais",
      value: service.timeline,
    },
    {
      icon: IconMapPin,
      label: "Où effectuer la démarche ?",
      value: service.location,
    },
    {
      icon: IconClock,
      label: "Horaires",
      value: service.hours,
    },
    {
      icon: IconDocument,
      label: "Pièces nécessaires",
      value: service.requiredDocuments?.join(" · "),
    },
  ];

  const relatedDemarches = demarches.filter((d) => d.serviceId === service.id);

  return (
    <>
      <PageHero
        title={service.name}
        subtitle={service.description}
        crumbs={[{ label: "Services", href: "/services" }, { label: service.name }]}
        icon={<Icon className="h-10 w-10" />}
      />

      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_340px]">
          {/* Contenu principal */}
          <div>
            <Reveal>
              <div className="space-y-4">
                <h2 className="text-2xl font-extrabold text-slate-900">
                  Comment effectuer la démarche ?
                </h2>
                <p className="text-[17px] leading-relaxed text-slate-600">{service.description}</p>
                <Alert variant="info" title="Service concerné">
                  Cette démarche relève du <strong>{service.contactDepartment}</strong> de la
                  mairie de Malika. Les horaires, tarifs et pièces exigées sont communiqués par le
                  service concerné, joignable au guichet de la mairie.
                </Alert>
              </div>
            </Reveal>

            {relatedDemarches.length > 0 && (
              <Reveal className="mt-10">
                <h2 className="mb-4 text-xl font-extrabold text-slate-900">
                  Démarches associées
                </h2>
                <div className="space-y-3">
                  {relatedDemarches.map((d) => (
                    <Link
                      key={d.slug}
                      href={`/demarches/${d.slug}`}
                      className="card card-hover flex items-center justify-between gap-4 p-5"
                    >
                      <div>
                        <h3 className="font-bold text-slate-900">{d.title}</h3>
                        <p className="mt-0.5 text-sm text-slate-500">{d.summary}</p>
                      </div>
                      <span className="btn-outline shrink-0 text-sm">Préparer</span>
                    </Link>
                  ))}
                </div>
              </Reveal>
            )}

            <Reveal className="mt-10">
              <h2 className="mb-4 text-xl font-extrabold text-slate-900">
                Formulaire de préparation
              </h2>
              <div className="rounded-2xl border-2 border-dashed border-primary/30 bg-primary-50/40 p-8 text-center">
                <p className="text-slate-600">
                  Préparez votre demande en ligne grâce à l&apos;espace{" "}
                  <strong className="text-primary-600">Mes démarches</strong>.
                </p>
                <Link href="/demarches" className="btn-primary mt-5">
                  Accéder à mes démarches
                </Link>
              </div>
            </Reveal>

            <Reveal className="mt-10">
              <h2 className="mb-4 text-xl font-extrabold text-slate-900">
                Documents téléchargeables
              </h2>
              <div className="card divide-y divide-slate-100">
                {[
                  "Formulaire de demande — {service.name}",
                  "Notice explicative de la démarche",
                ].map((doc) => (
                  <div key={doc} className="flex items-center justify-between gap-3 p-4">
                    <span className="flex items-center gap-3 text-sm font-medium text-slate-700">
                      <span className="rounded-lg bg-primary-50 p-2 text-primary-600">
                        <IconDownload className="h-4 w-4" />
                      </span>
                      {doc.replace("{service.name}", service.name)}
                    </span>
                    <span className="text-xs text-slate-400">Bientôt disponible</span>
                  </div>
                ))}
              </div>
            </Reveal>

            {(service.faq?.length ?? 0) > 0 && (
              <Reveal className="mt-10">
                <h2 className="mb-4 text-xl font-extrabold text-slate-900">Questions fréquentes</h2>
                <Accordion
                  items={service.faq.map((f) => ({ title: f.q, content: <p>{f.a}</p> }))}
                />
              </Reveal>
            )}
          </div>

          {/* Colonne latérale */}
          <aside className="hidden lg:block">
            <Reveal delay={100}>
              <div className="space-y-4 lg:sticky lg:top-28">
                <div className="card p-6">
                  <h2 className="font-bold text-slate-900">Fiche pratique</h2>
                  <dl className="mt-4 space-y-4">
                    {cardInfos.map((info) => (
                      <div key={info.label} className="flex gap-3">
                        <info.icon className="mt-0.5 h-5 w-5 shrink-0 text-primary-600" />
                        <div>
                          <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                            {info.label}
                          </dt>
                          <dd className="mt-0.5 text-sm text-slate-700">{info.value}</dd>
                        </div>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="card p-6">
                  <h2 className="font-bold text-slate-900">Contact du service</h2>
                  <div className="mt-3 space-y-2 text-sm text-slate-600">
                    <p className="flex items-center gap-2">
                      <IconPhone className="h-4 w-4 text-slate-400" />
                      {coordonnees.telephone[0]}
                    </p>
                    <p className="flex items-center gap-2">
                      <IconMail className="h-4 w-4 text-slate-400" />
                      {coordonnees.emailProcedures}
                    </p>
                  </div>
                  <a href="/contact" className="btn-secondary mt-4 w-full text-sm">
                    Page contact
                  </a>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}