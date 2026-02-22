"use client";

import { Button } from "@/components/ui/Button";
import { PRICING_PLANS } from "@/constants/data";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function PricingSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="pricing" className="relative overflow-hidden bg-slate-50 py-32">
      {/* Background patterns */}
      <div className="bg-mesh pointer-events-none absolute inset-0" />
      <div className="bg-dot-pattern pointer-events-none absolute inset-0 opacity-20" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-gradient-to-b from-brand-100/20 to-transparent blur-3xl" />

      <div ref={ref} className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className={`mx-auto mb-20 max-w-2xl text-center ${isVisible ? "reveal-up" : "opacity-0"}`}>
          {/* Illustration */}
          <div className="mx-auto mb-6 flex items-center justify-center">
            <svg width="56" height="56" viewBox="0 0 56 56" fill="none" className="text-brand-500">
              <rect x="8" y="12" width="40" height="32" rx="6" stroke="currentColor" strokeWidth="2" opacity="0.3" />
              <path d="M8 22h40" stroke="currentColor" strokeWidth="2" opacity="0.3" />
              <circle cx="28" cy="34" r="8" stroke="currentColor" strokeWidth="2" />
              <path d="M26 31v6M25 34h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <div className="mb-4 inline-flex rounded-full border border-brand-200/50 bg-brand-50 px-3 py-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
              Pricing
            </p>
          </div>
          <h2 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Simple, <span className="text-gradient">transparent</span> pricing
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-500">
            Start free and upgrade when you&apos;re ready. No hidden fees, cancel
            anytime.
          </p>
        </div>

        {/* Plans grid */}
        <div className="grid items-start gap-8 lg:grid-cols-3">
          {PRICING_PLANS.map((plan, index) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-3xl border p-8 transition-all duration-300 hover:-translate-y-1 sm:p-10 ${
                plan.featured
                  ? "border-brand-300 bg-white shadow-float ring-1 ring-brand-200 lg:scale-105 lg:z-10"
                  : "border-slate-200/60 bg-white shadow-card hover:shadow-float"
              } ${isVisible ? "reveal-up" : "opacity-0"}`}
              style={{ animationDelay: `${200 + index * 150}ms` }}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="rounded-full bg-brand-600 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-brand">
                    Most Popular
                  </span>
                </div>
              )}

              <div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {plan.name}
                </h3>
                <p className="mt-2 text-sm text-slate-500">{plan.description}</p>
              </div>

              <div className="mt-8 flex items-baseline gap-1">
                <span className="font-display text-5xl font-extrabold tracking-tight text-slate-900">
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="text-base font-medium text-slate-400">
                    {plan.period}
                  </span>
                )}
              </div>

              <div className="my-8 h-px bg-slate-200" />

              <ul className="flex-1 space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full ${
                        plan.featured
                          ? "bg-brand-100 text-brand-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                        <path
                          d="M1 4l2.5 2.5L9 1"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="text-sm font-medium text-slate-700">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-10">
                <Button
                  as="a"
                  href="#contact"
                  variant={plan.featured ? "primary" : "outline"}
                  size="lg"
                  className="w-full justify-center"
                >
                  {plan.cta}
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
