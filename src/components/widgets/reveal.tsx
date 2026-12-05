"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const rect = el.getBoundingClientRect();
      const inViewport = rect.top < window.innerHeight;
      if (!inViewport) {
        setVisible(false);
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
    );
    observer.observe(el);
    setReady(true);
    return () => observer.disconnect();
  }, []);

  const hiddenTransform = {
    up: "translateY(28px)",
    left: "translateX(-32px)",
    right: "translateX(32px)",
    none: "scale(0.96)",
  };

  const hidden = ready && !visible;

  return (
    <div
      ref={ref}
      className={cn("will-change-transform", className)}
      style={{
        opacity: hidden ? 0 : 1,
        transform: hidden ? hiddenTransform[direction] : "translateY(0) translateX(0) scale(1)",
        transitionProperty: ready ? "opacity, transform" : "none",
        transitionDuration: ready ? "0.8s" : "0s",
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
