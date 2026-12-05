import Image from "next/image";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Alert } from "@/components/ui/alert";
import { Reveal } from "@/components/widgets/reveal";
import { Section } from "@/components/ui/section";
import { IconCalendar } from "@/components/icons";
import {
  anciensMaires as fallbackAnciensMaires,
  periodeMaire,
  type AncienMaire,
} from "@/lib/data/commune";
import { getCollection } from "@/lib/data/site-store";

// ---------------------------------------------------------
// Rubrique « Les anciens maires » de la page Histoire.
// Les fiches (nom, portrait, période de fonction,actions
// marquantes) sont publiées par la municipalité depuis le
// back-office (Contenus → Anciens maires).
// ---------------------------------------------------------

function sortMaires(list: AncienMaire[]): AncienMaire[] {
  return [...list].sort((a, b) => {
    const order = (a.sortOrder ?? 0) - (b.sortOrder ?? 0);
    if (order !== 0) return order;
    return (a.debut ?? "").localeCompare(b.debut ?? "");
  });
}

export function AncienMaireCard({ maire }: { maire: AncienMaire }) {
  const hasPhoto = Boolean(maire.photo);
  const nom = (maire.name ?? "").trim();
  const periode = periodeMaire(maire);

  return (
    <article className="card card-hover flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-slate-100 via-surface to-primary-50">
        {hasPhoto ? (
          <Image
            src={maire.photo as string}
            alt={nom ? `Portrait de ${nom}` : "Portrait de l'ancien maire"}
            fill
            sizes="(max-width: 768px) 100vw, 420px"
            className="object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center p-6">
            <Avatar name={nom} seed={nom} size="lg" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        {periode && (
          <Badge tone="primary" className="self-start">
            <IconCalendar className="h-3.5 w-3.5" />
            {periode}
          </Badge>
        )}
        <h3 className="mt-3 text-lg font-extrabold text-slate-900">{nom}</h3>
        <p className="mt-1 text-sm font-medium text-slate-500">
          {maire.role || "Maire de Malika"}
        </p>
        {maire.delegation && (
          <p className="mt-3 text-sm leading-relaxed text-slate-600">{maire.delegation}</p>
        )}
        {maire.party && (
          <p className="mt-4 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
            {maire.party}
          </p>
        )}
      </div>
    </article>
  );
}

export async function AnciensMairesSection() {
  const publies = (await getCollection<AncienMaire[]>("anciens_maires", fallbackAnciensMaires))
    ?.filter((m) => Boolean((m.name ?? "").trim()));
  const maires = sortMaires(publies ?? []);

  if (maires.length === 0) return null;

  return (
    <section id="anciens-maires" className="scroll-mt-24 bg-slate-50 py-16">
      <div className="container-site">
        <Reveal>
          <Section
            label="Chronique municipale"
            title="Les anciens maires"
            subtitle="Les élus qui ont dirigé la commune de Malika, avec leurs périodes de fonction et leurs actions marquantes."
          />
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {maires.map((maire, i) => (
            <Reveal key={`${maire.name}-${i}`} delay={i * 80}>
              <AncienMaireCard maire={maire} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mt-10">
          <Alert variant="info" title="Chronologie communale">
            <p>
              Malika est devenue une commune d&apos;arrondissement en 1996, puis une commune de
              plein exercice en 2013 avec la loi n° 2013-10. Depuis la création du département de
              Keur Massar en 2021, elle est le chef-lieu de l&apos;arrondissement de Malika.
            </p>
          </Alert>
        </Reveal>
      </div>
    </section>
  );
}
