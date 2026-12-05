"use client";

import { Suspense } from "react";
import { getNoticeForDemarche, type DemarcheNotice } from "@/lib/data/demarches-notices";
import type { Demarche } from "@/lib/data/demarches";
import { Alert } from "@/components/ui/alert";
import { DemandeForm } from "@/components/citizen/demande-form";
import { IconClock, IconDocument, IconInfo, IconMapPin, IconMoney } from "@/components/icons";

interface NoticeDemarcheProps {
  demarche: Demarche;
  showForm?: boolean;
}

export function NoticeDemarche({ demarche, showForm = true }: NoticeDemarcheProps) {
  const notice: DemarcheNotice = getNoticeForDemarche(demarche);

  return (
    <section className="mt-12 space-y-6">
      <div className="rounded-3xl border border-primary/15 bg-primary-50/50 p-8 lg:p-10">
        <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
          <IconInfo className="h-5 w-5 text-primary-600" />
          Notice explicative — {demarche.title}
        </h2>
        <p className="mt-2 text-slate-600 leading-relaxed">{notice.intro}</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <NoticeItem icon={<IconMapPin className="h-4 w-4" />} label="Où déposer">
            {demarche.location}
          </NoticeItem>
          <NoticeItem icon={<IconClock className="h-4 w-4" />} label="Délai indicatif">
            {demarche.timeline}
          </NoticeItem>
          <NoticeItem icon={<IconMoney className="h-4 w-4" />} label="Coût">
            {demarche.cost}
          </NoticeItem>
          <NoticeItem icon={<IconDocument className="h-4 w-4" />} label="Service">
            {demarche.department}
          </NoticeItem>
        </div>

        {notice.ceQueCouvre && notice.ceQueCouvre.length > 0 && (
          <div className="mt-6 space-y-2">
            <h3 className="font-semibold text-slate-900">Ce que couvre cette démarche</h3>
            <ul className="list-disc list-inside space-y-1 text-sm text-slate-600">
              {notice.ceQueCouvre.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {notice.ceQueNeCouvrePas && notice.ceQueNeCouvrePas.length > 0 && (
          <div className="mt-6 space-y-2">
            <h3 className="font-semibold text-slate-900">Ce que cette démarche ne couvre pas</h3>
            <ul className="list-disc list-inside space-y-1 text-sm text-slate-600">
              {notice.ceQueNeCouvrePas.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {notice.bonASavoir && (
          <Alert variant="info" title="Bon à savoir" className="mt-6">
            {notice.bonASavoir}
          </Alert>
        )}
      </div>

      {showForm && (
        <div className="mt-8">
          <Suspense fallback={<FormPlaceholder />}>
            <div className="rounded-3xl border border-slate-100 bg-surface p-6 lg:p-8">
              <h3 className="text-lg font-extrabold text-slate-900 mb-1">
                Préparer ma demande
              </h3>
              <p className="text-sm text-slate-600 mb-6">
                Remplissez le formulaire pour déposer votre demande auprès du service{" "}
                <strong>{demarche.department}</strong>.
              </p>
              <DemandeForm preSelected={demarche.serviceId} />
            </div>
          </Suspense>
        </div>
      )}
    </section>
  );
}

function NoticeItem({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: string;
}) {
  return (
    <div className="rounded-xl border border-slate-100 bg-surface p-4">
      <div className="flex items-center gap-2 mb-1.5">
        {icon}
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{label}</span>
      </div>
      <p className="text-sm text-slate-700 leading-relaxed">{children}</p>
    </div>
  );
}

function FormPlaceholder() {
  return (
    <div className="h-48 rounded-2xl border border-dashed border-slate-200 bg-slate-50 flex items-center justify-center text-slate-400 text-sm">
      Chargement du formulaire…
    </div>
  );
}
