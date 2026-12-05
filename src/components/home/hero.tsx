"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { ComponentType } from "react";
import { cn } from "@/lib/utils";
import {
  IconArrowRight,
  IconChevronLeft,
  IconChevronRight,
  IconDocument,
  IconLand,
  IconMonitor,
  IconPause,
  IconPlay,
  type IconProps,
} from "@/components/icons";

const AUTOPLAY_DELAY = 7000;

type Slide = {
  image: string;
  icon: ComponentType<IconProps>;
  badge: string;
  title: string;
  highlight: string;
  description: string;
  primary: { href: string; label: string };
  secondary: { href: string; label: string };
};

function resolveHeroImage(heroImage?: string): string {
  const fallback = "/images/hero-ville.jpg";
  if (!heroImage) return fallback;
  const cleaned = heroImage.trim().replace(/\\+/g, "/").replace(/\/{2,}/g, "/");
  return cleaned.startsWith("/") ? cleaned : `/${cleaned}`;
}

export function Hero({ heroImage }: { heroImage?: string }) {
  const src = resolveHeroImage(heroImage);

  const slides: Slide[] = [
    {
      image: src,
      icon: IconDocument,
      badge: "Portail officiel · Commune de Malika",
      title: "Une commune moderne,",
      highlight: "proche de vous.",
      description:
        "Démarches, actualités et services municipaux : tout ce dont vous avez besoin, réuni en un seul endroit.",
      primary: { href: "/demarches", label: "Faire une démarche" },
      secondary: { href: "/la-commune", label: "Découvrir Malika" },
    },
    {
      image: "/images/voirie-urbanisme.jpg",
      icon: IconLand,
      badge: "Projets & réalisations",
      title: "Des projets qui transforment",
      highlight: "le cadre de vie.",
      description:
        "Voirie, assainissement et équipements publics : suivez les réalisations qui améliorent le quotidien.",
      primary: { href: "/projets", label: "Voir les projets" },
      secondary: { href: "/agenda", label: "L'agenda municipal" },
    },
    {
      image: "/images/portail-numerique.jpg",
      icon: IconMonitor,
      badge: "Services en ligne",
      title: "Vos démarches,",
      highlight: "sans file d'attente.",
      description:
        "Préparez votre demande en ligne et suivez l'avancement de votre dossier depuis chez vous.",
      primary: { href: "/mes-demarches", label: "Préparer une demande" },
      secondary: { href: "/mes-demarches/suivi", label: "Suivre mon dossier" },
    },
  ];

  const [active, setActive] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const isPaused = userPaused || reducedMotion;

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setTimeout(
      () => setActive((current) => (current + 1) % slides.length),
      AUTOPLAY_DELAY
    );
    return () => window.clearTimeout(timer);
  }, [active, isPaused, slides.length]);

  const goTo = (index: number) => {
    setActive((index + slides.length) % slides.length);
  };

  return (
    <section
      className="relative isolate overflow-hidden bg-primary text-white"
      role="region"
      aria-roledescription="carrousel"
      aria-label="À la une"
    >
      <div className="absolute inset-0" aria-hidden>
        {slides.map((slide, index) => (
          <div
            key={`background-${index}`}
            className={cn(
              "absolute inset-0 transition-opacity duration-700 ease-out",
              index === active ? "opacity-100" : "opacity-0"
            )}
          >
            <Image
              src={slide.image}
              alt=""
              fill
              priority={index === 0}
              loading={index === 0 ? undefined : "eager"}
              sizes="100vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-primary/75" aria-hidden />
      <div
        className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/40 to-transparent"
        aria-hidden
      />

      <div className="relative container-site py-14 lg:py-20">
        <div className="max-w-2xl">
          <h1 className="sr-only">Commune de Malika — portail officiel</h1>

          <div className="grid">
            {slides.map((slide, index) => {
              const isActive = index === active;
              return (
                <div
                  key={slide.title}
                  className={cn(
                    "col-start-1 row-start-1 transition-all duration-500 ease-out",
                    isActive
                      ? "z-10 translate-y-0 opacity-100"
                      : "pointer-events-none z-0 translate-y-2 opacity-0"
                  )}
                  aria-hidden={!isActive}
                  inert={!isActive}
                >
                  <span className="badge badge-white inline-flex items-center gap-2">
                    <slide.icon className="h-3.5 w-3.5 text-accent-400" />
                    {slide.badge}
                  </span>

                  <h2 className="mt-6 text-balance text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
                    {slide.title}{" "}
                    <span className="text-accent-400">{slide.highlight}</span>
                  </h2>

                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-primary-100">
                    {slide.description}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      href={slide.primary.href}
                      className="btn-white btn-lg group"
                    >
                      {slide.primary.label}
                      <IconArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                    <Link href={slide.secondary.href} className="btn-glass btn-lg">
                      {slide.secondary.label}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            className="mt-8 flex flex-wrap items-center justify-between gap-4"
            role="group"
            aria-label="Contrôles du diaporama"
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") {
                event.preventDefault();
                goTo(active - 1);
              }
              if (event.key === "ArrowRight") {
                event.preventDefault();
                goTo(active + 1);
              }
            }}
          >
            <div className="flex items-center gap-2">
              {slides.map((slide, index) => (
                <button
                  key={slide.title}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={`Aller à la diapositive ${index + 1} : ${slide.badge}`}
                  aria-current={index === active ? "true" : undefined}
                  className="group flex h-8 w-8 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                >
                  <span
                    className={cn(
                      "h-2.5 rounded-full transition-all duration-300",
                      index === active
                        ? "w-7 bg-accent-400"
                        : "w-2.5 bg-white/40 group-hover:bg-white/70"
                    )}
                  />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              {!reducedMotion && (
                <button
                  type="button"
                  onClick={() => setUserPaused((paused) => !paused)}
                  aria-label={
                    userPaused
                      ? "Reprendre le diaporama"
                      : "Mettre en pause le diaporama"
                  }
                  aria-pressed={userPaused}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
                >
                  {userPaused ? (
                    <IconPlay className="h-4 w-4" />
                  ) : (
                    <IconPause className="h-4 w-4" />
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={() => goTo(active - 1)}
                aria-label="Diapositive précédente"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
              >
                <IconChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => goTo(active + 1)}
                aria-label="Diapositive suivante"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-400 focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
              >
                <IconChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
