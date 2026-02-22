"use client";

import Image from "next/image";
import { HOW_IT_WORKS_STEPS } from "@/constants/data";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const STEP_ACCENTS = [
  { ring: "ring-brand-200", numBg: "bg-brand-600", numText: "text-white", tagBg: "bg-brand-50 border-brand-200/50 text-brand-600", dotBg: "bg-brand-500", glow: "from-brand-200/30 to-brand-100/10" },
  { ring: "ring-emerald-200", numBg: "bg-emerald-600", numText: "text-white", tagBg: "bg-emerald-50 border-emerald-200/50 text-emerald-600", dotBg: "bg-emerald-500", glow: "from-emerald-200/30 to-emerald-100/10" },
  { ring: "ring-amber-200", numBg: "bg-amber-500", numText: "text-white", tagBg: "bg-amber-50 border-amber-200/50 text-amber-600", dotBg: "bg-amber-500", glow: "from-amber-200/30 to-amber-100/10" },
  { ring: "ring-violet-200", numBg: "bg-violet-600", numText: "text-white", tagBg: "bg-violet-50 border-violet-200/50 text-violet-600", dotBg: "bg-violet-500", glow: "from-violet-200/30 to-violet-100/10" },
];

export function HowItWorksSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="how-it-works" className="relative overflow-hidden bg-slate-50 py-32">
      {/* Background patterns */}
      <div className="bg-radial-glow pointer-events-none absolute inset-0" />
      <div className="bg-dot-pattern pointer-events-none absolute inset-0 opacity-30" />
      <div className="pointer-events-none absolute -right-40 top-20 h-[400px] w-[400px] rounded-full bg-gradient-to-bl from-brand-100/20 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-20 h-[400px] w-[400px] rounded-full bg-gradient-to-tr from-violet-100/20 to-transparent blur-3xl" />

      <div ref={ref} className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header with illustration */}
        <div className={`mx-auto mb-20 max-w-2xl text-center ${isVisible ? "reveal-up" : "opacity-0"}`}>
          {/* Illustration */}
          <div className="mx-auto mb-6 flex items-center justify-center">
            <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="text-brand-500">
              <circle cx="12" cy="32" r="6" stroke="currentColor" strokeWidth="2" opacity="0.4" />
              <circle cx="28" cy="32" r="6" stroke="currentColor" strokeWidth="2" opacity="0.6" />
              <circle cx="44" cy="32" r="6" fill="currentColor" opacity="0.15" stroke="currentColor" strokeWidth="2" />
              <path d="M18 32h4M34 32h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
              <path d="M50 32h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M56 28l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="mb-4 inline-flex rounded-full border border-brand-200/50 bg-brand-50 px-3 py-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
              How It Works
            </p>
          </div>
          <h2 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Four steps to your{" "}
            <span className="text-gradient">dream job</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-500">
            Our proven process has helped thousands of candidates land offers at
            top companies worldwide.
          </p>
        </div>

        {/* Steps — alternating image left/right */}
        <div className="space-y-20">
          {HOW_IT_WORKS_STEPS.map((step, index) => {
            const accent = STEP_ACCENTS[index % STEP_ACCENTS.length];
            const isReversed = index % 2 !== 0;

            return (
              <div
                key={step.step}
                className={`flex flex-col items-center gap-10 lg:flex-row lg:gap-16 ${
                  isReversed ? "lg:flex-row-reverse" : ""
                } ${isVisible ? (isReversed ? "reveal-right" : "reveal-left") : "opacity-0"}`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                {/* Image side */}
                <div className="relative w-full flex-1">
                  <div className={`absolute -inset-3 -z-10 rounded-[2.5rem] bg-gradient-to-br ${accent.glow} blur-xl`} />
                  <div className={`group relative overflow-hidden rounded-[2rem] border border-slate-200/60 bg-white shadow-card ring-1 ${accent.ring} transition-all duration-500 hover:shadow-float`}>
                    <Image
                      src={step.image}
                      alt={step.title}
                      width={800}
                      height={600}
                      className="h-[280px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[340px]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

                    {/* Step number overlay */}
                    <div className={`absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl ${accent.numBg} font-display text-lg font-extrabold ${accent.numText} shadow-lg`}>
                      {step.step}
                    </div>

                    {/* Icon overlay bottom-right */}
                    <div className="absolute bottom-5 right-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/90 text-2xl shadow-lg backdrop-blur-md ring-1 ring-white/50">
                      {step.icon}
                    </div>
                  </div>
                </div>

                {/* Content side */}
                <div className="w-full flex-1">
                  <div className={`mb-4 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-widest ${accent.tagBg}`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${accent.dotBg}`} />
                    Step {step.step} of {HOW_IT_WORKS_STEPS.length}
                  </div>

                  <h3 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                    {step.title}
                  </h3>

                  <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-500">
                    {step.description}
                  </p>

                  {/* Progress indicator */}
                  <div className="mt-8 flex items-center gap-3">
                    {HOW_IT_WORKS_STEPS.map((_, i) => (
                      <div
                        key={i}
                        className={`h-2 rounded-full transition-all ${
                          i <= index
                            ? `w-10 ${accent.numBg}`
                            : "w-2 bg-slate-200"
                        }`}
                      />
                    ))}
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
