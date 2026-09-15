import { cn } from "@/lib/utils";

export function Quote({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <blockquote
      className={cn(
        "relative rounded-2xl border-l-4 border-accent bg-primary-50/60 p-6 text-xl font-bold leading-relaxed text-primary-900",
        className
      )}
    >
      <span aria-hidden="true" className="absolute -top-3 left-4 text-5xl text-accent/40">
        “
      </span>
      {children}
    </blockquote>
  );
}