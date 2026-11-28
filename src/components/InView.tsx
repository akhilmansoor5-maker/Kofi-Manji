"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type Props = {
  children: React.ReactNode;
  className?: string;
  /** Milliseconds of stagger applied to animated descendants. */
  delay?: number;
  as?: "div" | "section" | "article" | "li" | "figure";
  id?: string;
};

/**
 * Adds `is-in` once the element has scrolled into view, which is what the
 * .fade-up, .line-mask and .img-mask styles key off.
 */
export function InView({ children, className, delay = 0, as = "div", id }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  const Tag = as;

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ref={ref as any}
      id={id}
      style={delay ? ({ "--d": `${delay}ms` } as React.CSSProperties) : undefined}
      className={cn(shown && "is-in", className)}
    >
      {children}
    </Tag>
  );
}
