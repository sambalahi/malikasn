import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/widgets/reveal";
import { IconArrowRight, IconNetwork } from "@/components/icons";
import { organigrammeDirectorates } from "@/lib/data/institution";

export function OrganigrammeSection() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-20">
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
      <div className="container-site relative grid items-center gap-10 lg:grid-cols-2">
        <Reveal direction="left">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-primary-900 to-primary-950 p-10 text-white shadow-2xl sm:p-12">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/5 blur-2xl" />
            <div className="pointer-events-none absolute bottom-10 left-10 h-32 w-32 rounded-full bg-accent/10 blur-2xl" />
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-accent">
              <IconNetwork className="h-4 w-4" />
              Organisation municipale
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Comprendre l&apos;administration de Malika
            </h2>
            <p className="mt-4 leading-relaxed text-primary-100">
              Le Maire, le Conseil municipal, les services techniques, financiers et sociaux :
              découvrez comment la commune organise ses équipes au service de la population.
            </p>
            <ul className="mt-6 grid gap-2.5">
              {organigrammeDirectorates.slice(0, 4).map((d) => (
                <li
                  key={d.id}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.07] px-4 py-3 text-sm font-semibold backdrop-blur transition-all duration-300 hover:bg-white/10 hover:border-white/20"
                >
                  <span className="h-2 w-2 shrink-0 rounded-full bg-accent shadow-glow-accent" />
                  {d.name}
                </li>
              ))}
            </ul>
            <Link
              href="/institution/organigramme"
              className="btn mt-8 bg-gradient-to-r from-accent to-accent-500 text-white shadow-glow-accent/50 transition-all hover:-translate-y-0.5 hover:shadow-glow-accent"
            >
              Voir l&apos;organigramme complet
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={120} direction="right">
          <div className="text-center lg:text-left">
            <div className="mx-auto mb-6 flex h-28 w-28 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-soft-lg ring-1 ring-slate-100 lg:mx-0">
              <Image
                src="/images/branding/logo-commune-malika.png"
                alt="Logo officiel de la Commune de Malika"
                width={112}
                height={112}
                className="h-full w-full object-contain p-2"
              />
            </div>
            <h3 className="text-xl font-bold text-slate-900">
              Chaque service a son rôle, chaque citoyen a son interlocuteur
            </h3>
            <p className="mt-3 text-slate-600">
              L&apos;organigramme présente la direction municipale, les services et leurs missions
              pour orienter vos démarches vers le bon service.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2 lg:justify-start">
              {["Mairie", "Conseil municipal", "Administration", "Services techniques"].map(
                (chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-primary-100 bg-primary-50 px-4 py-1.5 text-sm font-semibold text-primary transition-all duration-200 hover:bg-primary hover:text-white hover:border-primary"
                  >
                    {chip}
                  </span>
                )
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}