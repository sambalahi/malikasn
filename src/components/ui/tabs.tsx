"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

export function Tabs({
  tabs,
  className,
}: {
  tabs: { id: string; label: string; content: React.ReactNode }[];
  className?: string;
}) {
  const [active, setActive] = useState(tabs[0]?.id);
  const activeTab = tabs.find((t) => t.id === active) ?? tabs[0];

  return (
    <div className={className}>
      <div
        role="tablist"
        className="relative flex gap-1 overflow-x-auto rounded-full border border-slate-200 bg-surface p-1 shadow-sm"
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={active === t.id}
            onClick={() => setActive(t.id)}
            className={cn(
              "relative whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
              active === t.id
                ? "bg-gradient-to-r from-primary to-primary-600 text-white shadow-md shadow-primary/25"
                : "text-slate-600 hover:bg-slate-50"
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div key={activeTab?.id} className="mt-6 animate-fade-up">
        {activeTab?.content}
      </div>
    </div>
  );
}