import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { Section } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { IconArrowRight, IconCheckCircle } from "@/components/icons";
import {
  conseillers as fallbackConseillers,
  commissions as fallbackCommissions,
  getCommissionMembers,
  getCommissionPresident,
  type Commission,
  type Official,
} from "@/lib/data/institution";
import { getCollection } from "@/lib/data/site-store";
import { CommissionContact } from "@/components/institution/commission-contact";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Commissions du Conseil municipal",
  description:
    "Les commissions permanentes du Conseil municipal de Malika : leurs missions, membres et domaines d'intervention.",
};

export default async function CommissionsPage() {
  const conseillers = await getCollection<Official[]>("conseillers", fallbackConseillers);
  const commissions = await getCollection<Commission[]>("commissions", fallbackCommissions);

  return (
    <>
      <PageHero
        title="Commissions du Conseil municipal"
        subtitle="Des commissions permanentes préparent les travaux du Conseil sur chaque grand sujet de la vie locale."
        crumbs={[
          { label: "Institution", href: "/institution" },
          { label: "Conseil municipal", href: "/institution/conseil-municipal" },
          { label: "Commissions" },
        ]}
      />

      <section className="py-16 lg:py-20">
        <div className="container-site">
          <Reveal className="mt-16">
            <Section
              label="Commissions"
              title="Les commissions du Conseil"
              subtitle="Des commissions permanentes préparent les travaux du Conseil sur chaque grand sujet de la vie locale."
              align="left"
            />
          </Reveal>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {commissions.map((c, i) => {
              const members = getCommissionMembers(conseillers, c);
              const president = getCommissionPresident(conseillers, c);

              return (
                <Reveal key={c.id} delay={i * 60}>
                  <div className="card h-full p-6">
                    <span className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-50 text-accent-700">
                      <IconCheckCircle className="h-6 w-6" />
                    </span>
                    <h3 className="font-bold text-slate-900">{c.name}</h3>
                    <p className="mt-1.5 text-sm font-semibold text-primary-700">
                      Président : {president?.name ?? "Non désigné"}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{c.domain}</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.description}</p>
                    <div className="mt-3">
                      <h4 className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        Missions
                      </h4>
                      {c.missions && c.missions.length > 0 ? (
                        <ul className="mt-2 space-y-1.5">
                          {c.missions.map((m) => (
                            <li key={m} className="flex items-start gap-2 text-xs text-slate-600">
                              <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                              {m}
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-1 text-xs text-slate-500">Aucune mission définie</p>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}