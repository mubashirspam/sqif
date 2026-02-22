"use client";

import { useEffect, useRef, useState } from "react";
import { STATS } from "@/constants/data";

function useCountUp(target: string, duration = 2000) {
  const [display, setDisplay] = useState("0");
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const numericMatch = target.match(/[\d,.]+/);
          if (!numericMatch) {
            setDisplay(target);
            return;
          }
          const numStr = numericMatch[0].replace(/,/g, "");
          const end = parseFloat(numStr);
          const prefix = target.slice(0, target.indexOf(numericMatch[0]));
          const suffix = target.slice(
            target.indexOf(numericMatch[0]) + numericMatch[0].length
          );
          const isDecimal = numStr.includes(".");
          const startTime = performance.now();

          function animate(now: number) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = eased * end;

            if (isDecimal) {
              setDisplay(`${prefix}${current.toFixed(1)}${suffix}`);
            } else {
              setDisplay(
                `${prefix}${Math.floor(current).toLocaleString()}${suffix}`
              );
            }

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setDisplay(target);
            }
          }

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return { ref, display };
}

export function StatsSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-600 via-indigo-600 to-violet-700 py-28">
      {/* Decorative gradient orbs */}
      <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-brand-600/15 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[400px] w-[400px] rounded-full bg-brand-400/10 blur-[100px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/5 blur-[100px]" />
      <div className="bg-grid-pattern absolute inset-0 opacity-[0.04]" />
      {/* Dot pattern overlay */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-16 text-center">
          {/* Illustration */}
          <div className="mx-auto mb-6 flex items-center justify-center">
            <svg width="56" height="56" viewBox="0 0 56 56" fill="none" className="text-brand-400">
              <path d="M8 42V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
              <path d="M18 42V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
              <path d="M28 42V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
              <path d="M38 42V14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
              <path d="M48 42V8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <circle cx="48" cy="8" r="3" fill="currentColor" />
              <path d="M4 42h48" stroke="currentColor" strokeWidth="1.5" opacity="0.3" />
            </svg>
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-400">
            By the numbers
          </p>
          <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Results that speak for themselves
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat) => (
            <StatCounter key={stat.label} value={stat.value} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatCounter({ value, label }: { value: string; label: string }) {
  const { ref, display } = useCountUp(value, 2200);

  return (
    <div
      ref={ref}
      className="group relative rounded-3xl border border-white/[0.06] bg-white/[0.03] p-8 text-center backdrop-blur-sm transition-all duration-300 hover:border-brand-500/20 hover:bg-white/[0.06]"
    >
      <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-b from-brand-500/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      <p className="relative font-display text-5xl font-extrabold tracking-tight text-white lg:text-6xl">
        {display}
      </p>
      <p className="relative mt-3 text-sm font-medium text-slate-400">{label}</p>
    </div>
  );
}
