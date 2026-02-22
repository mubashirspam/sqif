"use client";

import Image from "next/image";
import { SERVICES } from "@/constants/data";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const CARD_THEMES = [
  { border: "border-brand-200/40", bg: "bg-gradient-to-br from-brand-50 via-white to-brand-50/30", accent: "bg-brand-600", accentLight: "bg-brand-100 text-brand-700", tagBg: "bg-brand-50 text-brand-700 border-brand-200/50", glow: "from-brand-400/20 to-brand-600/10" },
  { border: "border-teal-200/40", bg: "bg-gradient-to-br from-teal-50 via-white to-emerald-50/30", accent: "bg-teal-600", accentLight: "bg-teal-100 text-teal-700", tagBg: "bg-teal-50 text-teal-700 border-teal-200/50", glow: "from-teal-400/20 to-emerald-600/10" },
  { border: "border-rose-200/40", bg: "bg-gradient-to-br from-rose-50 via-white to-pink-50/30", accent: "bg-rose-600", accentLight: "bg-rose-100 text-rose-700", tagBg: "bg-rose-50 text-rose-700 border-rose-200/50", glow: "from-rose-400/20 to-pink-600/10" },
  { border: "border-amber-200/40", bg: "bg-gradient-to-br from-amber-50 via-white to-orange-50/30", accent: "bg-amber-600", accentLight: "bg-amber-100 text-amber-700", tagBg: "bg-amber-50 text-amber-700 border-amber-200/50", glow: "from-amber-400/20 to-orange-600/10" },
];

export function ServicesSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="services" className="relative overflow-hidden bg-white py-32">
      {/* Background patterns */}
      <div className="bg-dot-pattern pointer-events-none absolute inset-0 opacity-40" />
      <div className="pointer-events-none absolute -right-64 top-0 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-brand-100/30 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute -left-64 bottom-0 h-[500px] w-[500px] rounded-full bg-gradient-to-tr from-teal-100/20 to-transparent blur-3xl" />

      <div ref={ref} className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header with illustration */}
        <div className={`mx-auto mb-20 max-w-2xl text-center ${isVisible ? "reveal-up" : "opacity-0"}`}>
          {/* Decorative illustration */}
          <div className="mx-auto mb-6 flex items-center justify-center">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="text-brand-500">
              <rect x="8" y="8" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="2" opacity="0.3" />
              <rect x="36" y="8" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="2" opacity="0.5" />
              <rect x="8" y="36" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="2" opacity="0.5" />
              <rect x="36" y="36" width="20" height="20" rx="4" fill="currentColor" opacity="0.15" stroke="currentColor" strokeWidth="2" />
              <circle cx="32" cy="32" r="6" fill="currentColor" opacity="0.8" />
            </svg>
          </div>
          <div className="mb-4 inline-flex rounded-full border border-brand-200/50 bg-brand-50 px-3 py-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
              Services
            </p>
          </div>
          <h2 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Everything you need to{" "}
            <span className="text-gradient">land the job</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-500">
            Purpose-built tools for practicing interviews, improving your
            profile, and getting guidance that accelerates outcomes.
          </p>
        </div>

        {/* Services — alternating image+text rows */}
        <div className="space-y-10">
          {SERVICES.map((service, index) => {
            const theme = CARD_THEMES[index % CARD_THEMES.length];
            const isReversed = index % 2 !== 0;

            return (
              <div
                key={service.title}
                className={`group relative overflow-hidden rounded-[2rem] border ${theme.border} ${theme.bg} shadow-card transition-all duration-500 hover:-translate-y-1 hover:shadow-float ${isVisible ? (isReversed ? "reveal-left" : "reveal-right") : "opacity-0"}`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Decorative corner glow */}
                <div className={`pointer-events-none absolute ${isReversed ? "-left-20 -top-20" : "-right-20 -top-20"} h-60 w-60 rounded-full bg-gradient-to-br ${theme.glow} blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-60`} />
                <div className="bg-diagonal-lines pointer-events-none absolute inset-0 opacity-30" />

                <div
                  className={`relative z-10 grid items-center gap-0 lg:grid-cols-2 ${
                    isReversed ? "lg:grid-flow-dense" : ""
                  }`}
                >
                  {/* Image side */}
                  <div className={`relative h-64 overflow-hidden sm:h-80 lg:h-full lg:min-h-[420px] ${isReversed ? "lg:col-start-2" : ""}`}>
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />

                    {/* Floating icon badge on image */}
                    <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90 text-xl shadow-lg backdrop-blur-md ring-1 ring-white/50">
                      {service.icon}
                    </div>
                  </div>

                  {/* Content side */}
                  <div className="relative p-8 sm:p-10 lg:p-14">
                    <div className={`mb-6 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-widest ${theme.tagBg}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${theme.accent}`} />
                      {service.title}
                    </div>

                    <h3 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                      {service.title}
                    </h3>

                    <p className="mt-4 max-w-md text-base leading-relaxed text-slate-500">
                      {service.description}
                    </p>

                    <ul className="mt-8 space-y-3">
                      {service.points.map((point) => (
                        <li key={point} className="flex items-center gap-3 text-sm font-medium text-slate-700">
                          <span className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full ${theme.accentLight}`}>
                            <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                              <path d="M1 4l2.5 2.5L9 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </span>
                          {point}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-8">
                      <span className={`inline-flex items-center gap-2 rounded-full ${theme.accent} px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-all hover:opacity-90 hover:shadow-xl`}>
                        Learn more
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                          <path d="M3 8h10m0 0L9 4m4 4L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
