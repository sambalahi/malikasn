"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { IconBot, IconClose, IconSend } from "@/components/icons";

interface BotMessage {
  role: "bot" | "user";
  text: string;
  href?: { label: string; url: string };
}

const quickActions = [
  "Horaires de la mairie",
  "Trouver un service",
  "État civil",
  "Signaler un problème",
];

function botReply(input: string): BotMessage {
  const q = input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  const match = (keywords: string[]) => keywords.some((k) => q.includes(k));

  if (match(["horaire", "ouverture", "heure"])) {
    return {
      role: "bot",
      text: "Les horaires de la mairie de Malika : Lundi – Vendredi, 08:00 – 17:00. Vous pouvez également consulter la rubrique Services de la commune.",
      href: { label: "Voir les services", url: "/services" },
    };
  }
  if (match(["etat civil", "naissance", "mariage", "acte", "etat-civil"])) {
    return {
      role: "bot",
      text: "Le service d'État civil de la mairie de Malika traite les actes de naissance, de mariage et de décès. Je vous invite à consulter la démarche dédiée pour connaître les pièces à fournir.",
      href: { label: "État civil", url: "/services/etat-civil" },
    };
  }
  if (match(["signaler", "probleme", "dechet", "voirie", "eclairage"])) {
    return {
      role: "bot",
      text: "Vous pouvez signaler un problème (voirie, éclairage, déchets, assainissement…) directement depuis la rubrique « Signaler un problème ». Vous recevrez un numéro de signalement pour suivre son traitement.",
      href: { label: "Signaler un problème", url: "/signalement" },
    };
  }
  if (match(["demarche", "dossier", "suivre", "document"])) {
    return {
      role: "bot",
      text: "La plupart des démarches locales se préparent depuis la rubrique « Mes démarches ». Vous y trouverez les démarches, les pièces à fournir et le suivi de votre dossier.",
      href: { label: "Mes démarches", url: "/demarches" },
    };
  }
  if (match(["taxe", "fiscalite", "impot", "payer"])) {
    return {
      role: "bot",
      text: "La fiscalité locale (taxes, patentes, licences) est gérée par le service des recettes de la mairie de Malika. Les taxes se règlent au guichet des recettes, aux heures d'ouverture du service.",
      href: { label: "Fiscalité locale", url: "/services/fiscalite" },
    };
  }
  if (match(["contact", "telephone", "adresse", "ou aller", "mairie"])) {
    return {
      role: "bot",
      text: "Pour contacter la mairie de Malika, la page Contact réunit les informations officielles et le formulaire de demande. La mairie de Malika se situe à l'Hôtel de Ville, département de Keur Massar, région de Dakar.",
      href: { label: "Nous contacter", url: "/contact" },
    };
  }

  return {
    role: "bot",
    text: "Je vous invite à contacter le service concerné. Pour avancer, je peux vous orienter vers les services, les démarches ou la page de contact de la mairie de Malika.",
  };
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<BotMessage[]>([
    {
      role: "bot",
      text: "Bonjour 👋 Je suis l'Assistant Malika. Je peux vous aider à trouver un service, une démarche ou répondre à vos questions pratiques sur la Commune de Malika.",
    },
  ]);
  const [input, setInput] = useState("");
  const [botTyping, setBotTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open, botTyping]);

  const send = (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setMessages((m) => [...m, { role: "user", text: clean }]);
    setInput("");
    setBotTyping(true);
    const reply = botReply(clean);
    setTimeout(() => {
      setMessages((m) => [...m, reply]);
      setBotTyping(false);
    }, 700);
  };

  return (
    <>
      {/* Bouton d'ouverture */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Fermer l'Assistant Malika" : "Ouvrir l'Assistant Malika"}
        className="fixed bottom-5 right-5 z-[80] flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-700 text-white shadow-[0_8px_32px_rgba(0,77,128,0.4)] transition-all duration-300 hover:scale-110 hover:shadow-[0_8px_40px_rgba(0,77,128,0.5)] active:scale-95"
      >
        {open ? <IconClose className="h-6 w-6" /> : <IconBot className="h-7 w-7" />}
        {!open && (
          <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-primary/30" />
        )}
      </button>

      {/* Fenêtre de chat */}
      {open && (
        <div
          role="dialog"
          aria-label="Assistant Malika"
          className="fixed bottom-24 right-5 z-[90] flex h-[min(72vh,560px)] w-[min(92vw,380px)] animate-slide-up flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-surface shadow-[0_20px_60px_rgba(0,0,0,0.15)] sm:bottom-24"
        >
          <div className="relative flex items-center gap-3 bg-gradient-to-r from-primary via-primary-700 to-primary-900 px-4 py-4 text-white">
            <span className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-white/10 blur-xl" />
            <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/15 backdrop-blur">
              <IconBot className="h-5 w-5" />
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-primary bg-emerald-400" />
            </span>
            <div>
              <p className="text-sm font-bold">Assistant Malika</p>
              <p className="text-[11px] text-primary-100">
                Assistant municipal automatique · en ligne
              </p>
            </div>
          </div>

          <div
            ref={scrollRef}
            className="flex-1 space-y-3 overflow-y-auto bg-gradient-to-b from-slate-50 to-slate-100/50 p-4"
          >
            {messages.map((m, i) => (
              <div
                key={i}
                className={cn(
                  "flex animate-fade-up",
                  m.role === "user" ? "justify-end" : "justify-start"
                )}
                style={{ animationDelay: "0.05s" }}
              >
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm",
                    m.role === "user"
                      ? "rounded-br-sm bg-gradient-to-br from-primary to-primary-700 text-white"
                      : "rounded-bl-sm bg-surface text-slate-700 ring-1 ring-slate-100"
                  )}
                >
                  {m.text}
                  {m.href && (
                    <Link
                      href={m.href.url}
                      onClick={() => setOpen(false)}
                      className="group mt-2 block border-t border-slate-100 pt-2 font-semibold text-primary-600 transition-colors hover:text-primary-700"
                    >
                      {m.href.label}{" "}
                      <span className="inline-block transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </Link>
                  )}
                </div>
              </div>
            ))}
            {botTyping && (
              <div className="flex animate-fade-in justify-start">
                <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm bg-surface px-4 py-3 shadow-sm ring-1 ring-slate-100">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-primary/60" />
                  <span
                    className="h-2 w-2 animate-bounce rounded-full bg-primary/60"
                    style={{ animationDelay: "0.15s" }}
                  />
                  <span
                    className="h-2 w-2 animate-bounce rounded-full bg-primary/60"
                    style={{ animationDelay: "0.3s" }}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-slate-100 bg-surface p-3">
            <div className="mb-2.5 flex flex-wrap gap-1.5">
              {quickActions.map((qa) => (
                <button
                  key={qa}
                  onClick={() => send(qa)}
                  className="rounded-full border border-primary/20 bg-primary-50/60 px-2.5 py-1 text-[11px] font-medium text-primary-600 transition-all duration-200 hover:border-primary/40 hover:bg-primary/10"
                >
                  {qa}
                </button>
              ))}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Écrivez votre question…"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition-all duration-200 focus:border-primary focus:bg-surface focus:ring-4 focus:ring-primary/10"
              />
              <button
                type="submit"
                aria-label="Envoyer le message"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary-700 text-white transition-all duration-300 hover:scale-105 hover:shadow-glow-primary active:scale-95"
              >
                <IconSend className="h-4 w-4" />
              </button>
            </form>
            <p className="mt-2 text-center text-[10px] text-slate-400">
              L&apos;assistant ne fournit que des informations générales. Pour toute décision,
              la réponse officielle de la Commune fait foi.
            </p>
          </div>
        </div>
      )}
    </>
  );
}