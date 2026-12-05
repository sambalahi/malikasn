import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { findNodeBySlug, getPathBySlug } from "@/lib/data/organigramme";
import { getOrgTree } from "@/lib/data/organigramme-store";
import { SERVICE_LABELS } from "@/lib/rbac";
import {
  IconArrowRight,
  IconChevronRight,
  IconNetwork,
  IconBuilding,
  IconMail,
  IconPhone,
} from "@/components/icons";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tree = await getOrgTree();
  const node = findNodeBySlug(tree, slug);
  if (!node) return { title: "Poste introuvable" };
  return {
    title: `${node.label} — Fiche de poste`,
    description: node.description,
  };
}

export default async function FicheDePostePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tree = await getOrgTree();
  const node = findNodeBySlug(tree, slug);
  if (!node) notFound();

  const path = getPathBySlug(tree, slug) ?? [];
  const breadcrumbs = path.map((n) => ({
    label: n.label,
    href:
      n.slug === slug
        ? undefined
        : `/institution/organigramme/fiche-de-poste/${n.slug}`,
  }));

  const head = node.head;
  const headFullName =
    [head?.firstName, head?.lastName].filter(Boolean).join(" ") || head?.name || "";
  const serviceLabel = head?.service ? SERVICE_LABELS[head.service] ?? head.service : null;

  return (
    <>
      <PageHero
        title={node.label}
        subtitle={node.description}
        crumbs={[
          { label: "Institution", href: "/institution" },
          { label: "Organigramme", href: "/institution/organigramme" },
          ...breadcrumbs.map((b) => ({
            label: b.label,
            ...(b.href ? { href: b.href } : {}),
          })),
        ]}
        icon={<IconBuilding className="h-10 w-10" />}
      />

      <section className="py-16 lg:py-20">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_340px]">
          {/* Main content */}
          <div className="space-y-10">
            {/* Path */}
            <Reveal>
              <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
                <IconNetwork className="h-4 w-4 text-primary-600" />
                {path.map((n, i) => (
                  <span key={n.id} className="flex items-center gap-2">
                    {i > 0 && <IconChevronRight className="h-3 w-3 text-slate-300" />}
                    {n.slug === slug ? (
                      <span className="font-semibold text-primary-600">{n.label}</span>
                    ) : (
                      <Link
                        href={`/institution/organigramme/fiche-de-poste/${n.slug}`}
                        className="hover:text-primary-600 transition-colors"
                      >
                        {n.label}
                      </Link>
                    )}
                  </span>
                ))}
              </div>
            </Reveal>

            {/* Description */}
            <Reveal>
              <div className="space-y-4">
                <h2 className="text-2xl font-extrabold text-slate-900">
                  Description du poste
                </h2>
                <p className="text-[17px] leading-relaxed text-slate-600">
                  {node.description}
                </p>
              </div>
            </Reveal>

            {/* Missions */}
            {node.missions.length > 0 && (
              <Reveal>
                <div className="card p-6">
                  <h3 className="font-bold text-slate-900">Missions principales</h3>
                  <ul className="mt-4 space-y-2.5">
                    {node.missions.map((m) => (
                      <li key={m} className="flex items-start gap-3 text-[15px]">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}

            {/* Children */}
            {node.children.length > 0 && (
              <Reveal>
                <h2 className="mb-4 text-xl font-extrabold text-slate-900">
                  Services rattachés
                </h2>
                <div className="grid gap-3 sm:grid-cols-2">
                  {node.children
                    .sort((a, b) => a.order - b.order)
                    .map((child) => (
                      <Link
                        key={child.id}
                        href={`/institution/organigramme/fiche-de-poste/${child.slug}`}
                        className="card card-hover flex items-start gap-3 p-4 transition-all hover:border-primary/30"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary-600">
                          <IconBuilding className="h-4 w-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="font-bold text-slate-900">{child.label}</p>
                          {child.head && (
                            <p className="text-xs text-slate-400">{child.head.title}</p>
                          )}
                          {child.children.length > 0 && (
                            <p className="mt-1 text-[11px] text-slate-400">
                              {child.children.length} service(s) rattaché(s)
                            </p>
                          )}
                        </div>
                        <IconArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-300" />
                      </Link>
                    ))}
                </div>
              </Reveal>
            )}
          </div>

          {/* Sidebar */}
          <aside className="hidden lg:block">
            <Reveal delay={100}>
              <div className="space-y-4 lg:sticky lg:top-28">
                {/* Head card */}
                {node.head && (
                  <div className="card p-6 text-center">
                    <Avatar
                      name={headFullName || node.label}
                      seed={node.id}
                      photo={node.head.photo}
                      size="lg"
                      className="mx-auto"
                    />
                    <h3 className="mt-3 font-bold text-slate-900">{node.head.title}</h3>
                    {headFullName && (
                      <p className="mt-1 text-sm text-slate-500">{headFullName}</p>
                    )}
                    <div className="mt-2 flex flex-wrap items-center justify-center gap-1.5">
                      {serviceLabel && <Badge tone="primary">{serviceLabel}</Badge>}
                      {head?.active === false ? (
                        <Badge tone="red">Poste non pourvu / suspendu</Badge>
                      ) : (
                        <Badge tone="green">En activité</Badge>
                      )}
                    </div>
                    {(head?.email || head?.phone) && (
                      <div className="mt-3 space-y-1 text-sm text-slate-600">
                        {head.email && (
                          <p className="flex items-center justify-center gap-1.5">
                            <IconMail className="h-3.5 w-3.5 text-primary-600" />
                            {head.email}
                          </p>
                        )}
                        {head.phone && (
                          <p className="flex items-center justify-center gap-1.5">
                            <IconPhone className="h-3.5 w-3.5 text-primary-600" />
                            {head.phone}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Quick info */}
                <div className="card p-6">
                  <h3 className="font-bold text-slate-900"> Informations</h3>
                  <dl className="mt-4 space-y-3 text-sm">
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Position
                      </dt>
                      <dd className="mt-0.5 text-slate-700">
                        Niveau {path.length - 1}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Services rattachés
                      </dt>
                      <dd className="mt-0.5 text-slate-700">
                        {node.children.length} service(s)
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Missions
                      </dt>
                      <dd className="mt-0.5 text-slate-700">
                        {node.missions.length} mission(s)
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Back link */}
                <Link
                  href="/institution/organigramme"
                  className="btn-secondary flex w-full items-center justify-center gap-2 text-sm"
                >
                  <IconArrowRight className="h-4 w-4 rotate-180" />
                  Retour à l&apos;organigramme
                </Link>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </>
  );
}
