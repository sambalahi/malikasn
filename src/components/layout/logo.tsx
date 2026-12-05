import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-3 transition-opacity hover:opacity-85", className)}
      aria-label="Accueil — Commune de Malika"
    >
      <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl shadow-sm transition-shadow duration-300 group-hover:shadow-md">
        <Image
          src="/images/branding/logo-commune-malika.png"
          alt="Logo officiel de la Commune de Malika"
          width={48}
          height={48}
          priority
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex min-w-0 flex-col leading-tight">
        <span
          className={cn(
            "truncate text-base font-extrabold tracking-tight transition-colors sm:text-lg",
            variant === "dark"
              ? "text-slate-900 group-hover:text-primary-600"
              : "text-white"
          )}
        >
          Malika
        </span>
        <span
          className={cn(
            "truncate text-[10px] font-medium uppercase tracking-[0.14em]",
            variant === "dark" ? "text-primary-600" : "text-primary-200"
          )}
        >
          
        </span>
      </span>
    </Link>
  );
}