import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { MAIRE } from "@/lib/data/institution";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { IconArrowRight, IconCamera } from "@/components/icons";
import { Reveal } from "@/components/widgets/reveal";

export function MaireSection() {
  const hasPhoto = Boolean(MAIRE.photo);
  const hasName = Boolean(MAIRE.name);

  return (
    <section className="relative overflow-hidden py-20" id="le-maire">
      <div className="pointer-events-none absolute -right-32 top-10 h-72 w-72 rounded-full bg-accent-50 blur-3xl" />
      <div className="container-site relative grid items-center gap-12 lg:grid-cols-2">
        <Reveal direction="left">
          <div className="relative mx-auto w-full max-w-md">
            <div
              className={cn(
                "relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-100 via-primary-50 to-white shadow-2xl ring-1 ring-slate-100",
                hasPhoto ? "aspect-[16/9]" : "aspect-[4/5]"
              )}
            >
              {hasPhoto ? (
                <Image
                  src={MAIRE.photo}
                  alt="Photo officielle du Maire de la Commune de Malika"
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  className="object-contain"
                  priority
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center">
                  <div className="relative flex h-40 w-40 items-center justify-center rounded-full bg-gradient-to-br from-primary/10 to-primary/5 ring-4 ring-white shadow-sm">
                    <Avatar
                      name={MAIRE.name || MAIRE.title}
                      seed="maire"
                      photo={MAIRE.photo}
                      size="xl"
                    />
                    <span className="absolute -bottom-1 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-slate-400 shadow-sm">
                      <IconCamera className="h-3 w-3" />
                      Photo à publier
                    </span>
                  </div>
                  <p className="max-w-[200px] text-[11px] leading-snug text-slate-400">
                    Le nom et la photo officiels du Maire seront publiés par la municipalité.
                  </p>
                </div>
              )}
            </div>
            {/* Décoration flottante */}
            <div className="absolute -bottom-4 -right-4 hidden -rotate-3 rounded-2xl bg-white p-4 shadow-xl ring-1 ring-slate-100 sm:block">
              <div className="text-3xl font-serif text-primary/40">&ldquo;</div>
            </div>
            <div className="absolute -left-4 -top-4 hidden h-24 w-24 animate-float rounded-2xl bg-gradient-to-br from-accent/80 to-accent-600 p-4 text-white shadow-lg sm:block">
              <p className="text-2xl font-extrabold leading-none">{MAIRE.attributions?.length ?? 0}</p>
              <p className="text-[10px] font-semibold uppercase tracking-wide opacity-90">
                priorités
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120} direction="right">
          <p className="section-label">Le Maire</p>
          <h2 className="section-title">{hasName ? MAIRE.name : MAIRE.title}</h2>
          {hasName && (
            <Badge tone="primary" className="mt-3">{MAIRE.role}</Badge>
          )}
          <blockquote className="relative mt-6 border-l-4 border-accent/60 pl-6 text-lg leading-relaxed text-slate-700 italic">
            &ldquo;Malika, au service de la population.&rdquo;
          </blockquote>
          <p className="mt-5 leading-relaxed text-slate-600">{MAIRE.delegation}</p>
          {MAIRE.attributions && MAIRE.attributions.length > 0 && (
            <ul className="mt-5 space-y-2.5">
              {MAIRE.attributions.slice(0, 4).map((item) => (
                <li key={item} className="group flex items-start gap-3 text-sm text-slate-600">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                    <IconArrowRight className="h-3 w-3" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          )}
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