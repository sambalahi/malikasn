import React from "react";
import { cn } from "@/lib/utils";
import {
  IconAlertCircle,
  IconAlertTriangle,
  IconCheckCircle,
  IconInfo,
} from "@/components/icons";

type AlertProps = {
  variant?: "info" | "success" | "warning" | "error";
  title?: string;
  children: React.ReactNode;
  className?: string;
};

const styles = {
  info: {
    container: "border-primary-100/40 bg-gradient-to-r from-primary-50/80 to-primary-50/40",
    icon: <IconInfo className="text-primary-600" />,
    iconColor: "text-primary-600",
    titleColor: "text-primary-700",
    textColor: "text-primary-700",
  },
  success: {
    container: "border-emerald-100/40 bg-gradient-to-r from-emerald-50/80 to-emerald-50/40",
    icon: <IconCheckCircle />,
    iconColor: "text-emerald-600",
    titleColor: "text-emerald-700",
    textColor: "text-emerald-700",
  },
  warning: {
    container: "border-amber-200/40 bg-gradient-to-r from-amber-50/80 to-amber-50/40",
    icon: <IconAlertTriangle />,
    iconColor: "text-amber-600",
    titleColor: "text-amber-700",
    textColor: "text-amber-700",
  },
  error: {
    container: "border-red-200/40 bg-gradient-to-r from-red-50/80 to-red-50/40",
    icon: <IconAlertCircle />,
    iconColor: "text-red-600",
    titleColor: "text-red-700",
    textColor: "text-red-700",
  },
};

export function Alert({ variant = "info", title, children, className }: AlertProps) {
  const s = styles[variant];
  return (
    <div
      role="status"
      className={cn("flex gap-3 rounded-2xl border p-5", s.container, className)}
    >
      <div className={cn("mt-0.5 shrink-0", s.iconColor)}>{s.icon}</div>
      <div className={cn("text-sm", s.textColor)}>
        {title && <p className={cn("mb-1 font-semibold", s.titleColor)}>{title}</p>}
        <div>{children}</div>
      </div>
    </div>
  );
}