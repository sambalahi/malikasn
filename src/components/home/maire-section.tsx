import Image from "next/image";
import Link from "next/link";
import { MAIRE } from "@/lib/data/institution";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/widgets/reveal";
import { IconArrowRight, IconCheckCircle } from "@/components/icons";

export function MaireSection() {
  return (
    <section className="bg-surface py-20 lg:py-24">
      <div className="container-site grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal direction="left">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-slate-100 ring-1 ring-slate-100">
            <Image
              src={MAIRE.photo}
              alt={`Photo officielle de ${MAIRE.name}, ${MAIRE.title}`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top"
            />
          </div>
        </Reveal>

        <Reveal delay={120} direction="right">
          <p className="section-label">Le Maire</p>
          <h2 className="section-title">{MAIRE.name}</h2>
          <p className="mt-1 text-lg font-semibold text-slate-500">
            {MAIRE.title}
          </p>

          <div className="mt-4">
            <Badge tone="primary">{MAIRE.role}</Badge>
          </div>

          <blockquote className="mt-6 border-l-4 border-accent pl-4 text-lg italic text-slate-700">
            « Malika, au service de la population. »
          </blockquote>

          <p className="mt-5 text-base leading-relaxed text-slate-600">
            {MAIRE.delegation}
          </p>

          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {MAIRE.attributions.slice(0, 4).map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-slate-700"
              >
                <IconCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-primary-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/la-commune/mot-du-maire" className="btn-primary">
              Lire le message du Maire
              <IconArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/institution/maire" className="btn-outline">
              Fiche institutionnelle
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
