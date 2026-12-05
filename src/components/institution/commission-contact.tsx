import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { commissions } from "@/lib/data/institution";
import { type Commission } from "@/lib/data/institution";
import { Reveal } from "@/components/widgets/reveal";

export function CommissionContact({ commissions }: { commissions: Commission[] }) {
  return (
    <div className="rounded-2xl border border-primary/20 bg-primary-50/60 p-6 sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Badge tone="primary">Sessions publiques</Badge>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-700">
            Les sessions du Conseil et leurs comptes-rendus sont annoncés dans l&apos;agenda
            municipal et publiés dans la rubrique Transparence.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href="/agenda" className="btn-secondary text-sm">Voir l&apos;agenda</a>
          <a href="/transparence/deliberations" className="btn-secondary text-sm">
            Voir les délibérations
          </a>
        </div>
      </div>
    </div>
  );
}