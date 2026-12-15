"use client";

import { useEffect, useRef } from "react";

// Fades and slides its children in the first time they scroll into view.
// Anything already on screen when the page loads is left alone, so nothing flashes.
export default function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) return;
    el.classList.add("reveal-hidden");
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.classList.remove("reveal-hidden");
        io.disconnect();
      }
    }, { threshold: 0.12 });
    io.observe(el);
    return () => {
      io.disconnect();
      el.classList.remove("reveal-hidden");
    };
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`} style={{ "--d": `${delay}ms` } as React.CSSProperties}>
      {children}
    </div>
  );
}
