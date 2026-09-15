"use client";

import { BudgetEditor } from "@/components/admin/budget-editor";

export default function BudgetAdminPage() {
  return (
    <div>
      <h1 className="text-2xl font-extrabold text-slate-900">Budget communal</h1>
      <p className="mt-1 text-sm text-slate-500">
        Saisissez les lignes du budget (prévu / réalisé) par année, section et volet. Elles sont
        publiées immédiatement sur la page /transparence/budget.
      </p>

      <div className="mt-6">
        <BudgetEditor />
      </div>
    </div>
  );
}