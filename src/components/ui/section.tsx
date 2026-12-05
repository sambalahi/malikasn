import React from "react";
import { cn } from "@/lib/utils";

export function Section({
  label,
  title,
  subtitle,
  align = "center",
  className,
}: {
  label?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}) {
  const centered = align === "center";
  return (
    <div className={cn("mb-10 sm:mb-14", centered ? "text-center" : "text-left", className)}>
      {label && (
        <p
          className={cn(
            "inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-primary-600",
            centered && "justify-center"
          )}
        >
          <span className="h-px w-8 bg-gradient-to-r from-transparent to-primary/50" />
          {label}
          <span className="h-px w-8 bg-gradient-to-l from-transparent to-primary/50" />
        </p>
      )}
      <h2
        className={cn(
          "text-balance mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] lg:leading-tight",
          centered && "mx-auto max-w-3xl"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-lg leading-relaxed text-slate-500",
            centered && "mx-auto max-w-2xl"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}