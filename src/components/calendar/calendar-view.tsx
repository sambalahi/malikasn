"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import type { EventItem } from "@/lib/data/events";
import { Badge } from "@/components/ui/badge";
import { IconCalendar, IconChevronLeft, IconChevronRight, IconMapPin, IconPlus } from "@/components/icons";

const typeTone: Record<string, "primary" | "green" | "accent" | "sunset" | "amber"> = {
  Réunion: "primary",
  Cérémonie: "accent",
  "Activité culturelle": "amber",
  "Activité sportive": "green",
  Campagne: "sunset",
  "Consultation citoyenne": "sunset",
  Événement: "amber",
};

export function Calendar({
  initialMonth = new Date().getMonth(),
  initialYear = new Date().getFullYear(),
  events,
}: {
  initialMonth?: number;
  initialYear?: number;
  events: EventItem[];
}) {
  const [view, setView] = useState<"list" | "calendar">("list");
  const [month, setMonth] = useState(initialMonth);
  const [year, setYear] = useState(initialYear);

  const monthNames = [
    "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
    "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre",
  ];
  const dayNames = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

  const firstDay = new Date(year, month, 1);
  const startWeekday = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();

  const eventsInMonth = events.filter((e) => {
    const d = new Date(e.date + "T00:00:00");
    return d.getMonth() === month && d.getFullYear() === year;
  });

  const eventsByDay: Record<number, EventItem[]> = {};
  eventsInMonth.forEach((e) => {
    const day = new Date(e.date + "T00:00:00").getDate();
    (eventsByDay[day] ??= []).push(e);
  });

  const sorted = [...events].sort((a, b) => a.date.localeCompare(b.date));
  const upcoming = sorted.filter((e) => e.date >= today.toISOString().slice(0, 10));

  const changeMonth = (delta: number) => {
    let m = month + delta;
    let y = year;
    if (m < 0) { m = 11; y -= 1; }
    if (m > 11) { m = 0; y += 1; }
    setMonth(m);
    setYear(y);
  };

  const addToCalendar = (e: EventItem, event: React.MouseEvent) => {
    event.preventDefault();
    const dt = new Date(e.date + "T" + (e.time || "10:00"));
    const start = dt.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const end = new Date(dt.getTime() + 60 * 60 * 1000)
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d{3}/, "");
    window.open(
      `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(e.title)}&dates=${start}/${end}&details=${encodeURIComponent(e.description || "")}&location=${encodeURIComponent(e.location)}`,
      "_blank"
    );
  };

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-1 rounded-full border border-slate-200 bg-surface p-1">
          {(["list", "calendar"] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-semibold transition-colors",
                view === v ? "bg-primary text-white" : "text-slate-600 hover:bg-slate-50"
              )}
            >
              {v === "list" ? "Liste" : "Calendrier"}
            </button>
          ))}
        </div>
        <p className="flex items-center gap-2 text-sm text-slate-500">
          <IconCalendar className="h-4 w-4 text-primary-600" />
          Nombre d&apos;événements : {events.length}
        </p>
      </div>

      {view === "list" && (
        <div className="space-y-4">
          {sorted.map((e) => {
            const d = new Date(e.date + "T00:00:00");
            return (
              <div key={e.id} className="card card-hover flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-primary text-white">
                  <span className="text-xl font-extrabold leading-none">{d.getDate()}</span>
                  <span className="mt-0.5 text-[10px] uppercase tracking-wider text-primary-100">
                    {monthNames[d.getMonth()].slice(0, 4)}
                  </span>
                </div>
                <div className="flex-1">
                  <Badge tone={typeTone[e.type] ?? "gray"}>{e.type}</Badge>
                  <h3 className="mt-1.5 font-bold text-slate-900">{e.title}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                    <IconMapPin className="h-3.5 w-3.5" />
                    {e.location}
                  </p>
                  {e.description && <p className="mt-1.5 text-sm text-slate-600">{e.description}</p>}
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-bold text-slate-700">{e.time}</span>
                  <button
                    type="button"
                    onClick={(ev) => addToCalendar(e, ev)}
                    className="btn-outline text-sm"
                    aria-label={`Ajouter ${e.title} à mon calendrier`}
                  >
                    <IconPlus className="h-4 w-4" />
                    Agenda
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {view === "calendar" && (
        <div className="card overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-6 py-4">
            <button onClick={() => changeMonth(-1)} className="rounded-lg p-2 hover:bg-slate-200" aria-label="Mois précédent">
              <IconChevronLeft className="h-5 w-5" />
            </button>
            <h3 className="text-lg font-extrabold text-slate-900">
              {monthNames[month]} {year}
            </h3>
            <button onClick={() => changeMonth(1)} className="rounded-lg p-2 hover:bg-slate-200" aria-label="Mois suivant">
              <IconChevronRight className="h-5 w-5" />
            </button>
          </div>
          <div className="grid grid-cols-7 border-b border-slate-100 bg-surface text-center">
            {dayNames.map((d) => (
              <div key={d} className="py-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {Array.from({ length: startWeekday }).map((_, i) => (
              <div key={`empty-${i}`} className="min-h-[80px] border-b border-r border-slate-50 bg-slate-50/50" />
            ))}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const evs = eventsByDay[day] ?? [];
              const isToday =
                today.getDate() === day && today.getMonth() === month && today.getFullYear() === year;
              return (
                <div
                  key={day}
                  className={cn(
                    "min-h-[80px] border-b border-r border-slate-100 p-2",
                    isToday && "bg-primary-50"
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold",
                      isToday ? "bg-primary text-white" : "text-slate-600"
                    )}
                  >
                    {day}
                  </span>
                  <div className="mt-1 space-y-1">
                    {evs.map((e) => (
                      <a
                        key={e.id}
                        href="#"
                        onClick={(ev) => {
                          ev.preventDefault();
                          setView("list");
                        }}
                        className="block truncate rounded bg-primary-100 px-1.5 py-0.5 text-[10px] font-semibold text-primary-600"
                        title={e.title}
                      >
                        {e.time && `${e.time} · `}
                        {e.title}
                      </a>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}