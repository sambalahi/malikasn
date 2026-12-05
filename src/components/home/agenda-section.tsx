import Link from "next/link";
import type { EventItem } from "@/lib/data/events";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/widgets/reveal";
import { IconArrowRight, IconClock, IconMapPin } from "@/components/icons";

function monthShort(date: string) {
  return new Date(`${date}T00:00:00`)
    .toLocaleDateString("fr-FR", { month: "short" })
    .replace(".", "");
}

export function AgendaSection({ events }: { events: EventItem[] }) {
  const today = new Date().toISOString().slice(0, 10);
  const sorted = [...events].sort((a, b) => a.date.localeCompare(b.date));
  const upcoming = sorted.filter((e) => e.date >= today).slice(0, 3);
  const selection = (upcoming.length > 0 ? upcoming : sorted).slice(0, 3);

  if (selection.length === 0) return null;

  return (
    <section className="bg-surface py-20 lg:py-24">
      <div className="container-site">
        <Reveal>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="section-label">Agenda municipal</p>
              <h2 className="section-title">Les prochains rendez-vous</h2>
              <p className="section-subtitle">
                Réunions, consultations, cérémonies et activités : participez à
                la vie de votre commune.
              </p>
            </div>
            <Link href="/agenda" className="btn-outline shrink-0">
              Tout l&apos;agenda
              <IconArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {selection.map((event, i) => (
            <Reveal key={event.id} delay={i * 70}>
              <Link
                href="/agenda"
                className="card card-hover flex h-full flex-col p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-primary text-white">
                    <span className="text-xl font-extrabold leading-none">
                      {new Date(`${event.date}T00:00:00`).getDate()}
                    </span>
                    <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-primary-100">
                      {monthShort(event.date)}
                    </span>
                  </div>
                  <Badge tone="primary">{event.type}</Badge>
                </div>

                <h3 className="mt-4 text-lg font-bold leading-snug text-slate-900">
                  {event.title}
                </h3>
                <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {event.description}
                </p>

                <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs text-slate-500">
                  <p className="flex items-center gap-2">
                    <IconMapPin className="h-3.5 w-3.5 shrink-0 text-primary-600" />
                    {event.location}
                  </p>
                  <p className="flex items-center gap-2">
                    <IconClock className="h-3.5 w-3.5 shrink-0 text-primary-600" />
                    {event.time}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
