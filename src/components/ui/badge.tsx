import React from "react";
import { cn } from "@/lib/utils";

export type BadgeTone =
  | "primary"
  | "accent"
  | "sunset"
  | "gray"
  | "green"
  | "amber"
  | "red";

const tones: Record<BadgeTone, string> = {
  primary: "bg-primary-50 text-primary-600 ring-1 ring-inset ring-current/20",
  accent: "bg-accent-50 text-accent-700 ring-1 ring-inset ring-current/20",
  sunset: "bg-sunset-50 text-sunset-600 ring-1 ring-inset ring-current/20",
  gray: "bg-slate-100 text-slate-600 ring-1 ring-inset ring-current/20",
  green: "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-current/20",
  amber: "bg-amber-50 text-amber-700 ring-1 ring-inset ring-current/20",
  red: "bg-red-50 text-red-700 ring-1 ring-inset ring-current/20",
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