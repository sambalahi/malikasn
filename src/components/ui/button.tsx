import React from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "white" | "accent" | "ghost";
type ButtonSize = "sm" | "md" | "lg" | "icon";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  children: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white hover:bg-primary-700 shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5",
  secondary:
    "border border-primary/20 bg-primary/5 text-primary-600 hover:border-primary/40 hover:bg-primary/10 hover:-translate-y-0.5",
  outline:
    "border border-slate-200 bg-surface text-slate-700 hover:border-primary/40 hover:text-primary-600 hover:-translate-y-0.5 hover:shadow-sm",
  white:
    "bg-surface text-primary-600 shadow-md hover:bg-slate-50 hover:-translate-y-0.5 hover:shadow-lg",
  accent:
    "bg-accent-600 text-white hover:bg-accent-800 shadow-md shadow-accent/25 hover:shadow-lg hover:shadow-accent/35 hover:-translate-y-0.5",
  ghost: "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs gap-1.5",
  md: "px-4 py-2.5 text-sm gap-2",
  lg: "px-6 py-3 text-base gap-2.5",
  icon: "p-2",
};

function Spinner() {
  return (
    <span
      aria-hidden="true"
      className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-current opacity-40"
      style={{ borderTopColor: "transparent" }}
    />
  );
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant = "primary", size = "md", fullWidth, loading, disabled, children, ...props },
    ref
  ) => (
    <button
      ref={ref}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-200 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2",
        fullWidth && "w-full",
        loading && "cursor-wait",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {loading && <Spinner />}
      {children}
    </button>
  )
);
Button.displayName = "Button";