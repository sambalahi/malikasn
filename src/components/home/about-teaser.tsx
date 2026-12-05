import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/widgets/reveal";
import { geographie } from "@/lib/data/commune";
import {
  IconArrowRight,
  IconCheckCircle,
  IconMapPin,
} from "@/components/icons";

const milestones = [
  { year: "1904", label: "Fondation du village religieux" },
  { year: "1996", label: "Commune d'arrondissement" },
  { year: "2013", label: "Commune de plein exercice" },
  { year: "2021", label: "Chef-lieu d'arrondissement" },
];

const highlights = [
  "Des services publics de proximité et accessibles",
  "Une gestion transparente et ouverte aux citoyens",
  "Un territoire riche : littoral, lac de Wouye, espaces naturels",
  "Une jeunesse engagée et des initiatives citoyennes",
];

export function AboutTeaser() {
  return (
    <section className="bg-surface py-20 lg:py-24">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal direction="left">
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl ring-1 ring-slate-100">
              <Image
                src="/images/commune-territoire.jpg"
                alt="Vue du territoire de la commune de Malika"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-4 flex items-center gap-2 text-sm text-slate-500">
              <IconMapPin className="h-4 w-4 text-primary-600" />
              {geographie.departement} · {geographie.region}
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={120} direction="right">
          <p className="section-label">Notre territoire</p>
          <h2 className="section-title">
            Une municipalité moderne, attachée à son terroir
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Située dans le département de {geographie.departement}, la Commune de
            Malika conjugue croissance urbaine et vie de quartier. La
            municipalité agit chaque jour pour améliorer le cadre de vie, les
            services et les opportunités offertes à sa population.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-slate-700"
              >
                <IconCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {milestones.map((m) => (
              <div
                key={m.year}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3"
              >
                <p className="text-lg font-extrabold leading-none text-primary-600">
                  {m.year}
                </p>
                <p className="mt-1.5 text-[11px] font-medium leading-snug text-slate-500">
                  {m.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/la-commune" className="btn-primary">
              Découvrir la commune
              <IconArrowRight className="h-4 w-4" />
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
