import Link from "next/link";
import { coordonnees } from "@/lib/data/commune";
import { Reveal } from "@/components/widgets/reveal";
import { IconArrowRight } from "@/components/icons";

export function CtaSection() {
  return (
    <section
      className="bg-primary py-16 text-white lg:py-20"
      aria-label="Nous contacter"
    >
      <div className="container-site text-center">
        <Reveal>
          <p className="text-sm font-bold uppercase tracking-widest text-accent-400">
            À votre écoute
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl text-balance text-3xl font-extrabold text-white sm:text-4xl">
            Une question ? Une démarche ? Nous sommes là pour vous.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-primary-100">
            Nos équipes vous accompagnent dans vos démarches et recueillent vos
            signalements pour améliorer le cadre de vie de la commune.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="btn-accent btn-lg">
              Nous contacter
              <IconArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/signalement" className="btn-glass btn-lg">
              Signaler un problème
            </Link>
          </div>

          <p className="mt-6 text-sm text-primary-100">
            {coordonnees.horaires} · {coordonnees.telephone[0]}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
