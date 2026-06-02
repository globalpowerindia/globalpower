"use client";

import { useEffect, useRef } from "react";

type Props = {
  children: React.ReactNode;
  delay?: number;
  className?: string;
};

export default function ScrollReveal({ children, delay = 0, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let observer: IntersectionObserver;

    // Double rAF ensures the browser paints opacity:0 before we start watching
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              el.style.transitionDelay = `${delay}ms`;
              el.classList.add("sr-visible");
              observer.unobserve(el);
            }
          },
          { threshold: 0, rootMargin: "0px 0px -5% 0px" }
        );
        observer.observe(el);
      });
    });

    return () => observer?.disconnect();
  }, [delay]);

  return (
    <div ref={ref} className={`sr-hidden ${className}`}>
      {children}
    </div>
  );
}
