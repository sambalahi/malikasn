import Link from "next/link";
import { cn } from "@/lib/utils";
import { IconChevronRight } from "@/components/icons";

interface Crumb {
  label: string;
  href?: string;
}

export function PageHero({
  title,
  subtitle,
  crumbs,
  children,
  icon,
}: {
  title: string;
  subtitle?: string;
  crumbs?: Crumb[];
  children?: React.ReactNode;
  icon?: React.ReactNode;
}) {
  const last = crumbs?.[crumbs.length - 1];
  return (
    <section className="relative overflow-hidden border-b border-slate-100 bg-gradient-to-br from-primary via-primary-800 to-primary-950 text-white">
      {/* Dégradés décoratifs */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.35) 0, transparent 45%), radial-gradient(circle at 80% 0%, rgba(255,255,255,0.25) 0, transparent 40%)",
        }}
      />
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 animate-blob rounded-full bg-white/5 blur-3xl" />
      <div
        className="pointer-events-none absolute -right-16 bottom-0 h-64 w-64 animate-blob rounded-full bg-accent/10 blur-3xl"
        style={{ animationDelay: "-5s" }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="container-site relative py-14 sm:py-20">
        {crumbs && crumbs.length > 0 && (
          <nav
            aria-label="Fil d'Ariane"
            className="mb-5 animate-fade-down opacity-0"
            style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}
          >
            <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-primary-100">
              <li>
                <Link href="/" className="transition-opacity hover:opacity-80">
                  Accueil
                </Link>
              </li>
              {crumbs.map((c, i) => (
                <li key={i} className="flex items-center gap-1.5">
                  <IconChevronRight className="h-3 w-3 opacity-60" />
                  {c.href ? (
                    <Link href={c.href} className="transition-opacity hover:opacity-80">
                      {c.label}
                    </Link>
                  ) : (
                    <span className={cn(i === crumbs.length - 1 && "font-semibold text-white")}>
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div
          className="flex items-start gap-4 animate-fade-up opacity-0"
          style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}
        >
          {icon && (
            <div className="mt-1 hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-primary-200 backdrop-blur sm:flex">
              {icon}
            </div>
          )}
          <div>
            <h1 className="text-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-primary-100">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {children && (
          <div className="mt-8 animate-fade-up opacity-0" style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Fil d'Ariane" className="container-site py-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-slate-500">
        <li>
          <Link href="/" className="hover:text-primary-600">
            Accueil
          </Link>
        </li>
        {items.map((c, i) => (
          <li key={i} className="flex items-center gap-1.5">
            <IconChevronRight className="h-3 w-3 text-slate-400" />
            {c.href ? (
              <Link href={c.href} className="hover:text-primary-600">
                {c.label}
              </Link>
            ) : (
              <span className="font-medium text-slate-800">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}