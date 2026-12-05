import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { Section } from "@/components/ui/section";
import { Alert } from "@/components/ui/alert";
import { IconArrowRight } from "@/components/icons";

export const metadata: Metadata = {
  title: "Vivre à Malika",
  description:
    "La vie locale de Malika : jeunesse, femmes, sport, culture, environnement, éducation, santé et économie locale.",
};

export function VieLocalePage({
  title,
  subtitle,
  intro,
  items,
}: {
  title: string;
  subtitle: string;
  intro: string;
  items: { title: string; desc: string; href?: string }[];
}) {
  return (
    <>
      <PageHero title={title} subtitle={subtitle} crumbs={[{ label: "Vie locale", href: "/vie-locale" }, { label: title }]} />
      <section className="py-16 lg:py-20">
        <div className="container-site">
          <Reveal>
            <p className="mx-auto max-w-3xl text-center text-[17px] leading-relaxed text-slate-600">
              {intro}
            </p>
          </Reveal>
          <Reveal className="mt-12">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {items.map((item, i) => (
                <div key={item.title} className="card card-hover p-6">
                  <h2 className="font-bold text-slate-900">{item.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                  {item.href && (
                    <Link href={item.href} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-600">
                      En savoir plus
                      <IconArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal className="mt-10">
            <Alert variant="info" title="Des informations qui évoluent">
              Les programmes détaillés, calendriers et modalités d&apos;inscription sont publiés par la
              municipalité et ses services partenaires au fil des saisons.
            </Alert>
          </Reveal>
        </div>
      </section>
    </>
  );
}