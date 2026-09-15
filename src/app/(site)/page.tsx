import Link from "next/link";
import Image from "next/image";
import { Hero } from "@/components/home/hero";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/widgets/reveal";
import { MaireSection } from "@/components/home/maire-section";
import { GallerySection } from "@/components/home/gallery-section";
import { DocumentsSection } from "@/components/home/documents-section";
import { OrganigrammeSection } from "@/components/home/organigramme-section";
import { ServiceCard } from "@/components/widgets/service-card";
import { NewsCard } from "@/components/widgets/news-card";
import { ProjectCard } from "@/components/widgets/project-card";
import { Badge } from "@/components/ui/badge";
import { Counter } from "@/components/widgets/counter";
import { services as fallbackServices } from "@/lib/data/services";
import { articles as fallbackArticles } from "@/lib/data/articles";
import { projets as fallbackProjets } from "@/lib/data/projets";
import { events as fallbackEvents } from "@/lib/data/events";
import { getCollection, getSiteConfig } from "@/lib/data/site-store";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";
import {
  IconArrowRight,
  IconChart,
  IconDocument,
  IconGlobe,
  IconMapPin,
  IconUsers,
} from "@/components/icons";

function AboutTeaser() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-20 lg:py-24">
      <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-accent/5 blur-3xl" />
      <div className="container-site relative grid items-center gap-12 lg:grid-cols-2">
        <Reveal direction="left">
          <div className="relative">
            <div className="aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl ring-1 ring-slate-100">
              <Image
                src="/images/commune-territoire.jpg"
                alt="Vue du territoire de la commune de Malika"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            {/* Carte flottante compteur */}
            <div className="absolute -bottom-6 -right-6 hidden rounded-2xl bg-white/95 p-5 shadow-soft-lg ring-1 ring-slate-100 backdrop-blur-sm sm:block">
              <p className="text-3xl font-extrabold text-primary">
                <Counter value={1} suffix="" />
              </p>
              <p className="text-sm text-slate-500">Commune au service de la population</p>
            </div>
            {/* Badge localisation */}
            <div className="absolute -left-4 top-8 hidden items-center gap-2 rounded-full bg-white/95 px-4 py-2.5 shadow-soft-lg ring-1 ring-slate-100 backdrop-blur-sm lg:flex">
              <IconMapPin className="h-4 w-4 text-accent" />
              <span className="text-sm font-semibold text-slate-700">Dakar · Keur Massar</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120} direction="right">
          <p className="section-label">La Commune de Malika</p>
          <h2 className="section-title">
            Une municipalité moderne, transparente et proche de vous
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Située dans le département de Keur Massar, dans la région de Dakar, la Commune de
            Malika met en œuvre une politique publique locale orientée vers le bien-être de sa
            population : services de proximité, infrastructures, jeunesse, femmes, sport, culture
            et environnement.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              "Des services publics de proximité et accessibles",
              "Une gestion transparente et ouverte aux citoyens",
              "Un territoire riche : plage, lac de Wouye, espaces naturels",
              "Une jeunesse engagée et des initiatives citoyennes",
            ].map((item) => (
              <li key={item} className="group flex items-start gap-3 text-slate-700">
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                  <IconArrowRight className="h-3 w-3" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/la-commune" className="btn-primary">
              Découvrir la commune
            </Link>
            <Link href="/institution" className="btn-outline">
              L&apos;institution municipale
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function ServicesSection({ services }: { services: typeof fallbackServices }) {
  const featured = services.slice(0, 8);
  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-24">
      <div className="container-site">
        <Reveal>
          <Section
            label="Services aux citoyens"
            title="Vos services en quelques clics"
            subtitle="État civil, urbanisme, fiscalité, voirie… retrouvez l'ensemble des démarches municipales et le détail de chaque procédure."
          />
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((s, i) => (
            <Reveal key={s.id} delay={i * 60}>
              <ServiceCard slug={s.id} name={s.name} description={s.description} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 text-center">
          <Link href="/services" className="btn-secondary">
            Voir tous les services
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function NewsSection({ articles }: { articles: typeof fallbackArticles }) {
  const featuredNews = articles.slice(0, 3);
  return (
    <section className="relative overflow-hidden bg-slate-50 py-20 lg:py-24">
      <div className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
      <div className="container-site relative">
        <Reveal>
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="section-label">Le média municipal</p>
              <h2 className="section-title">Actualités de la commune</h2>
            </div>
            <Link href="/actualites" className="btn-outline shrink-0">
              Toutes les actualités
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {featuredNews.map((a, i) => (
            <Reveal key={a.slug} delay={i * 90}>
              <NewsCard article={a} priority={i === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function AgendaTeaser({ events }: { events: typeof fallbackEvents }) {
  const upcoming = [...events]
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 3);
  return (
    <section className="relative overflow-hidden bg-white py-20 lg:py-24">
      <div className="pointer-events-none absolute -right-20 bottom-20 h-48 w-48 rounded-full bg-accent/5 blur-3xl" />
      <div className="container-site relative">
        <Reveal>
          <Section
            label="Agenda municipal"
            title="Les prochains rendez-vous"
            subtitle="Réunions, cérémonies, activités sportives et culturelles : restez informé de la vie municipale."
          />
        </Reveal>
        <div className="mx-auto grid max-w-4xl gap-4">
          {upcoming.map((e, i) => (
            <Reveal key={e.id} delay={i * 80}>
              <Link
                href="/agenda"
                className="card card-hover group flex flex-col gap-4 p-5 sm:flex-row sm:items-center"
              >
                <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-700 text-white shadow-md shadow-primary/20 transition-all duration-300 group-hover:scale-110 group-hover:shadow-glow-primary">
                  <span className="text-xl font-extrabold leading-none">
                    {new Date(e.date + "T00:00:00").getDate()}
                  </span>
                  <span className="mt-0.5 text-[10px] uppercase tracking-wider text-primary-100">
                    {new Date(e.date + "T00:00:00")
                      .toLocaleDateString("fr-FR", { month: "short" })
                      .replace(".", "")}
                  </span>
                </div>
                <div className="flex-1">
                  <Badge tone="primary" className="mb-1.5">{e.type}</Badge>
                  <h3 className="font-bold text-slate-900 transition-colors duration-200 group-hover:text-primary">
                    {e.title}
                  </h3>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                    <IconMapPin className="h-3.5 w-3.5" />
                    {e.location}
                  </p>
                </div>
                <span className="hidden text-sm font-semibold text-primary transition-transform duration-200 group-hover:translate-x-1 sm:block">
                  {e.time}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8 text-center">
          <Link href="/agenda" className="btn-secondary">
            Voir tout l&apos;agenda
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function ProjectsTeaser({ projets }: { projets: typeof fallbackProjets }) {
  const active = projets.filter((p) => p.status === "EN COURS").slice(0, 3);
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-950 via-primary-950 to-primary-900 py-20 text-white lg:py-24">
      <div className="pointer-events-none absolute left-1/4 top-0 h-80 w-80 rounded-full bg-white/5 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-64 w-64 rounded-full bg-accent/10 blur-3xl" />
      <div className="container-site relative">
        <Reveal>
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-accent">
                Projets et réalisations
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Les projets de Malika
              </h2>
            </div>
            <Link
              href="/projets"
              className="btn border border-white/25 bg-white/10 text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/20"
            >
              Tous les projets
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {active.map((p, i) => (
            <Reveal key={p.slug ?? p.id} delay={i * 90}>
              <ProjectCard projet={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function TransparencyTeaser() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-20 lg:py-24">
      <div className="pointer-events-none absolute -right-24 top-0 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
      <div className="container-site relative grid items-center gap-12 lg:grid-cols-2">
        <Reveal direction="left">
          <p className="section-label">Transparence</p>
          <h2 className="section-title">Une gestion municipale ouverte et responsable</h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Budgets, délibérations, arrêtés, marchés publics et documents officiels : la Commune de
            Malika publie ses actes pour renforcer la confiance des citoyens.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {[
              { icon: IconDocument, label: "Documents officiels", href: "/transparence/documents" },
              { icon: IconChart, label: "Budget communal", href: "/transparence/budget" },
              { icon: IconGlobe, label: "Données ouvertes", href: "/transparence" },
              { icon: IconUsers, label: "Marchés publics", href: "/transparence/marches-publics" },
            ].map((d) => (
              <Link
                key={d.label}
                href={d.href}
                className="card card-hover group flex items-center gap-3 p-4"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                  <d.icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-semibold text-slate-800 transition-colors duration-200 group-hover:text-primary">
                  {d.label}
                </span>
              </Link>
            ))}
          </div>
        </Reveal>
        <Reveal delay={120} direction="right">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary-700 to-primary-900 p-8 text-white shadow-2xl sm:p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
            <div className="pointer-events-none absolute bottom-10 left-10 h-32 w-32 rounded-full bg-accent/10 blur-2xl" />
            <h3 className="relative text-2xl font-extrabold">Malika en chiffres</h3>
            <p className="relative mt-2 text-sm text-primary-100">
              Un territoire en pleine croissance au cœur de Keur Massar
            </p>
            <div className="relative mt-8 grid grid-cols-2 gap-y-8">
              <div>
                <p className="text-4xl font-extrabold">
                  <Counter value={100} suffix="k" />
                </p>
                <p className="mt-1 text-sm text-primary-100">Habitants</p>
              </div>
              <div>
                <p className="text-4xl font-extrabold">
                  <Counter value={20} suffix=" km²" />
                </p>
                <p className="mt-1 text-sm text-primary-100">Superficie</p>
              </div>
              <div>
                <p className="text-4xl font-extrabold">
                  <Counter value={5} suffix="" />
                </p>
                <p className="mt-1 text-sm text-primary-100">Zones principales</p>
              </div>
              <div>
                <p className="text-4xl font-extrabold">
                  <Counter value={15} suffix="" />
                </p>
                <p className="mt-1 text-sm text-primary-100">Services en ligne</p>
              </div>
            </div>
            <p className="relative mt-8 border-t border-white/20 pt-4 text-xs text-primary-100/80">
              Chiffres indicatifs, donnés à titre informatif — à confirmer par les services de la
              Commune.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function CtaSection() {
  return (
    <section className="py-20 lg:py-24">
      <div className="container-site">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-primary-700 to-primary-900 px-8 py-16 text-center text-white shadow-2xl sm:px-16">
          {/* Décorations */}
          <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
          <Reveal>
            <p className="relative text-sm font-bold uppercase tracking-wider text-accent">
              Malika, au service de la population
            </p>
            <h2 className="relative mx-auto mt-3 max-w-2xl text-balance text-3xl font-extrabold tracking-tight sm:text-4xl">
              Besoin d&apos;aide ou d&apos;information ? Notre équipe est à votre écoute.
            </h2>
            <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link href="/contact" className="btn bg-accent px-6 text-white shadow-glow-accent/50 transition-all hover:-translate-y-0.5 hover:bg-accent-600 hover:shadow-glow-accent">
                Nous contacter
              </Link>
              <Link
                href="/signalement"
                className="btn border border-white/30 bg-white/10 text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/20"
              >
                Signaler un problème
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default async function HomePage() {
  const [services, articles, projets, events, cfg] = await Promise.all([
    getCollection("services", fallbackServices),
    getCollection("articles", fallbackArticles),
    getCollection("projets", fallbackProjets),
    getCollection("events", fallbackEvents),
    getSiteConfig(),
  ]);

  return (
    <>
      <Hero heroImage={cfg.heroImage} />
      <AboutTeaser />
      <ServicesSection services={services} />
      <MaireSection />
      <NewsSection articles={articles} />
      <AgendaTeaser events={events} />
      <ProjectsTeaser projets={projets} />
      <DocumentsSection />
      <TransparencyTeaser />
      <OrganigrammeSection />
      <GallerySection />
      <CtaSection />
    </>
  );
}