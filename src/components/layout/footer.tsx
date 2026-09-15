import Link from "next/link";
import { Logo } from "./logo";
import { getCachedSiteConfig } from "@/lib/data/site-store";
import {
  IconFacebook,
  IconGlobe,
  IconInstagram,
  IconMail,
  IconMapPin,
  IconPhone,
  IconYoutube,
} from "@/components/icons";

const footerColumns = [
  {
    title: "La Commune",
    links: [
      { label: "Mot du Maire", href: "/la-commune/mot-du-maire" },
      { label: "Présentation", href: "/la-commune" },
      { label: "Histoire", href: "/la-commune/histoire" },
      { label: "Institution", href: "/institution" },
      { label: "Découvrir Malika", href: "/decouvrir-malika" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "État civil", href: "/services/etat-civil" },
      { label: "Urbanisme", href: "/services/urbanisme" },
      { label: "Fiscalité locale", href: "/services/fiscalite" },
      { label: "Voirie", href: "/services/voirie" },
      { label: "Marchés", href: "/services/marches-occupations" },
      { label: "Tous les services", href: "/services" },
    ],
  },
  {
    title: "Citoyens",
    links: [
      { label: "Mes démarches", href: "/demarches" },
      { label: "Signaler un problème", href: "/signalement" },
      { label: "Actualités", href: "/actualites" },
      { label: "Agenda", href: "/agenda" },
      { label: "Projets", href: "/projets" },
      { label: "Transparence", href: "/transparence" },
    ],
  },
  {
    title: "Institutionnel",
    links: [
      { label: "Mentions légales", href: "/mentions-legales" },
      { label: "Politique de confidentialité", href: "/politique-de-confidentialite" },
      { label: "Politique de cookies", href: "/politique-cookies" },
      { label: "Accessibilité", href: "/accessibilite" },
      { label: "Contact", href: "/contact" },
      { label: "Plan du site", href: "/plan-du-site" },
      { label: "Espace administration", href: "/admin" },
    ],
  },
];

export async function Footer() {
  const cfg = await getCachedSiteConfig();
  const socialIcons: Record<string, typeof IconFacebook> = {
    facebook: IconFacebook,
    instagram: IconInstagram,
    youtube: IconYoutube,
  };

  return (
    <footer className="relative overflow-hidden border-t border-slate-800/60 bg-slate-950 text-slate-300">
      {/* Dégradé décoratif supérieur */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="pointer-events-none absolute -left-32 -top-48 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />

      <div className="container-site relative py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Logo variant="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              {cfg.descriptionShort}
            </p>
            <div className="mt-6 space-y-3 text-sm">
              <p className="group flex items-start gap-3 text-slate-400">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-primary-300 transition-colors group-hover:bg-primary/20 group-hover:text-white">
                  <IconMapPin className="h-4 w-4" />
                </span>
                <span>
                  {cfg.adresse}
                  {cfg.adresse2 ? ` — ${cfg.adresse2}` : ""}
                </span>
              </p>
              {cfg.telephone.map((t) => (
                <p key={t} className="group flex items-center gap-3 text-slate-400">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-primary-300 transition-colors group-hover:bg-primary/20 group-hover:text-white">
                    <IconPhone className="h-4 w-4" />
                  </span>
                  {t}
                </p>
              ))}
              <p className="group flex items-center gap-3 text-slate-400">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 text-primary-300 transition-colors group-hover:bg-primary/20 group-hover:text-white">
                  <IconMail className="h-4 w-4" />
                </span>
                {cfg.email}
              </p>
            </div>
            <div className="mt-8 flex items-center gap-2.5">
              {cfg.reseaux.filter((r) => r.url).map((r) => {
                const Icon = socialIcons[r.label.toLowerCase()] ?? IconGlobe;
                return (
                  <a
                    key={r.label + r.url}
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${r.label} — Commune de Malika`}
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-white hover:shadow-glow-primary"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerColumns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h3 className="mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white">
                  <span className="h-1 w-1 rounded-full bg-accent" />
                  {col.title}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="group flex items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-white"
                      >
                        <span className="h-1 w-1 rounded-full bg-primary-600 opacity-0 transition-all duration-300 group-hover:opacity-100" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
      </div>

      <div className="relative border-t border-slate-800/60">
        <div className="container-site flex flex-col items-center justify-between gap-4 py-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Commune de Malika — Portail officiel ·{" "}
            <span className="italic">Malika, au service de la population</span>
          </p>
          <p className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
            Portail municipal officiel
          </p>
        </div>
      </div>
    </footer>
  );
}