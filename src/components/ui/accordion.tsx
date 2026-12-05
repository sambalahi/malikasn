"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { IconChevronDown } from "@/components/icons";

export function Accordion({
  items,
  className,
}: {
  items: { title: string; content: React.ReactNode }[];
  className?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className={cn("overflow-hidden rounded-2xl border border-slate-200 bg-surface shadow-sm", className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className={cn(i > 0 && "border-t border-slate-100")}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className={cn(
                "flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                isOpen ? "bg-primary-50/50" : "hover:bg-slate-50/70"
              )}
            >
              <span
                className={cn(
                  "font-semibold transition-colors duration-200",
                  isOpen ? "text-primary-600" : "text-slate-800"
                )}
              >
                {item.title}
              </span>
              <span
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                  isOpen
                    ? "rotate-180 border-primary bg-primary text-white"
                    : "border-slate-200 text-slate-400"
                )}
              >
                <IconChevronDown className="h-4 w-4" />
              </span>
            </button>
            <div
              className={cn(
                "grid transition-all duration-300 ease-out",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              )}
            >
              <div className="overflow-hidden">
                <div className="px-5 pb-5 pr-10 text-sm leading-relaxed text-slate-600">
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}