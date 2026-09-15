import type { Metadata } from "next";
import { PageHero } from "@/components/ui/page-hero";
import { Reveal } from "@/components/widgets/reveal";
import { Calendar } from "@/components/calendar/calendar-view";
import { events as fallbackEvents } from "@/lib/data/events";
import { getCollection } from "@/lib/data/site-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Agenda municipal",
  description:
    "L'agenda de la commune de Malika : réunions, cérémonies, événements, activités sportives et culturelles, campagnes et consultations citoyennes.",
};

export default async function AgendaPage() {
  const events = await getCollection("events", fallbackEvents);

  return (
    <>
      <PageHero
        title="Agenda de Malika"
        subtitle="Réunions, cérémonies, événements culturels et sportifs : la vie municipale en direct."
        crumbs={[{ label: "Agenda" }]}
      >
        <span className="badge bg-white/15 text-white">Ajout à votre calendrier disponible</span>
      </PageHero>
      <section className="py-14">
        <div className="container-site">
          <Reveal>
            <Calendar events={events} />
          </Reveal>
        </div>
      </section>
    </>
  );
}