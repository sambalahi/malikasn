import Link from "next/link";
import Image from "next/image";
import fs from "node:fs";
import path from "node:path";
import {
  IconArrowRight,
  IconCalendar,
  IconChevronRight,
  IconDocument,
  IconHome,
  IconMapPin,
} from "@/components/icons";
import { Badge } from "@/components/ui/badge";

function resolveHeroImage(heroImage?: string): string {
  const fallback = "/images/hero-ville.jpg";
  if (!heroImage) return fallback;
  const cleaned = heroImage.trim().replace(/\\+/g, "/").replace(/\/{2,}/g, "/");
  const src = cleaned.startsWith("/") ? cleaned : `/${cleaned}`;
  try {
    const full = path.join(process.cwd(), "public", src);
    return fs.existsSync(full) ? src : fallback;
  } catch {
    return fallback;
  }
}

export function Hero({ heroImage }: { heroImage?: string }) {
  const src = resolveHeroImage(heroImage);

  return (
    <section className="relative overflow-hidden bg-primary">
      {/* Visuel de fond */}
      <div className="absolute inset-0">
        <Image
          src={src}
          alt="Vue d'une ville côtière sénégalaise au coucher du soleil"
          fill
          priority
          sizes="(min-width: 1536px) 1536px, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/85 to-primary/35" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-primary/90 to-transparent" />
      </div>

      {/* Motifs décoratifs animés */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 animate-blob rounded-full bg-white/5 blur-2xl" />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 animate-blob rounded-full bg-white/5 blur-xl"
        style={{ animationDelay: "-4s" }}
      />
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />

      {/* Filet décoratif */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="container-site relative py-28 sm:py-36 lg:py-44">
        <div className="max-w-3xl">
          <div
            className="mb-6 animate-fade-down opacity-0"
            style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}
          >
            <Badge
              tone="accent"
              className="border border-accent/30 bg-gradient-to-r from-accent to-accent-600 px-4 py-1.5 text-white shadow-glow-accent backdrop-blur"
            >
              <IconMapPin className="h-3.5 w-3.5" />
              Dakar · Département de Keur Massar
            </Badge>
          </div>

          <h1
            className="animate-fade-up text-balance text-[2.5rem] font-extrabold leading-[1.1] tracking-tight text-white opacity-0 sm:text-5xl lg:text-[3.75rem] lg:leading-[1.05]"
            style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}
          >
            Bienvenue sur le site officiel de la{" "}
            <span className="bg-gradient-to-r from-accent via-accent-400 to-accent-200 bg-clip-text text-transparent">
              Commune de Malika
            </span>
          </h1>

          <p
            className="mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-primary-50 opacity-0 sm:text-xl"
            style={{ animationDelay: "0.35s", animationFillMode: "forwards" }}
          >
            Un service public local plus proche, plus accessible et plus numérique.
          </p>

          <div
            className="mt-10 flex animate-fade-up flex-col gap-3 opacity-0 sm:flex-row"
            style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}
          >
            <Link
              href="/la-commune"
              className="group btn bg-accent px-7 py-3.5 text-base text-white shadow-glow-accent/50 transition-all hover:-translate-y-0.5 hover:bg-accent-600 hover:shadow-glow-accent"
            >
              Découvrir la commune
              <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/services"
              className="btn border border-white/25 bg-white/10 px-7 py-3.5 text-base text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/20"
            >
              Nos services
            </Link>
          </div>
        </div>
      </div>

      {/* Barre d'accès rapide */}
      <div className="relative border-t border-white/10 bg-slate-950/30 backdrop-blur-xl">
        <div className="container-site grid grid-cols-2 gap-0.5 sm:grid-cols-4">
          {[
            { icon: IconDocument, label: "État civil", href: "/services/etat-civil" },
            { icon: IconHome, label: "Signaler un problème", href: "/signalement" },
            { icon: IconCalendar, label: "Agenda municipal", href: "/agenda" },
            { icon: IconChevronRight, label: "Tous les services", href: "/services" },
          ].map((q) => (
            <Link
              key={q.label}
              href={q.href}
              className="group flex items-center gap-3 rounded-xl px-4 py-4 text-sm font-semibold text-white/90 transition-all duration-300 hover:bg-white/10 hover:text-white"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent transition-all duration-300 group-hover:bg-accent group-hover:text-white">
                <q.icon className="h-4.5 w-4.5" />
              </span>
              <span className="truncate">{q.label}</span>
              <IconArrowRight className="ml-auto h-4 w-4 shrink-0 text-white/30 transition-all duration-300 group-hover:translate-x-1 group-hover:text-white" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}