import React from "react";
import { cn } from "@/lib/utils";

type BadgeTone = "primary" | "accent" | "gray" | "green" | "amber" | "red" | "blue";

const tones: Record<BadgeTone, string> = {
  primary: "bg-primary-50 text-primary ring-1 ring-inset ring-primary-100",
  accent: "bg-accent-50 text-accent-600 ring-1 ring-inset ring-accent-100",
  gray: "bg-slate-100 text-slate-600 ring-1 ring-inset ring-slate-200/60",
  green: "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-100",
  amber: "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-100",
  red: "bg-red-50 text-red-700 ring-1 ring-inset ring-red-100",
  blue: "bg-sky-50 text-sky-700 ring-1 ring-inset ring-sky-100",
};

export function Badge({
  tone = "gray",
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: BadgeTone }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-200",
        tones[tone],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}