"use client";

import { useState } from "react";
import { FAQ_ITEMS } from "@/constants/data";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="faq" className="relative overflow-hidden bg-white py-32">
      {/* Background patterns */}
      <div className="bg-dot-pattern pointer-events-none absolute inset-0 opacity-25" />
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[400px] w-[400px] rounded-full bg-gradient-to-br from-brand-100/20 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-1/4 h-[350px] w-[350px] rounded-full bg-gradient-to-tl from-violet-100/15 to-transparent blur-3xl" />

      <div ref={ref} className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-16 lg:grid-cols-[0.4fr_0.6fr] lg:gap-20">
          {/* Left — sticky header */}
          <div className={`lg:sticky lg:top-32 lg:self-start ${isVisible ? "reveal-left" : "opacity-0"}`}>
            {/* Illustration */}
            <div className="mb-6">
              <svg width="56" height="56" viewBox="0 0 56 56" fill="none" className="text-brand-500">
                <circle cx="28" cy="28" r="20" stroke="currentColor" strokeWidth="2" opacity="0.2" />
                <path d="M22 22c0-3.314 2.686-6 6-6s6 2.686 6 6c0 2.21-1.194 4.14-2.973 5.184C29.83 28.01 28 29.343 28 31v1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <circle cx="28" cy="37" r="1.5" fill="currentColor" />
              </svg>
            </div>
            <div className="mb-4 inline-flex rounded-full border border-brand-200/50 bg-brand-50 px-3 py-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                FAQ
              </p>
            </div>
            <h2 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Frequently asked <span className="text-gradient">questions</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-500">
              Can&apos;t find what you&apos;re looking for? Reach out to our
              support team and we&apos;ll get back to you within 24 hours.
            </p>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700"
            >
              Contact support
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 8h10m0 0L9 4m4 4L9 12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>

          {/* Right — accordion */}
          <div className={`space-y-4 ${isVisible ? "reveal-right" : "opacity-0"}`} style={{ animationDelay: "200ms" }}>
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={item.question}
                  className={`rounded-2xl border transition-all duration-200 ${
                    isOpen
                      ? "border-brand-200 bg-brand-50/30 shadow-sm"
                      : "border-slate-200/60 bg-white hover:border-slate-300"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-base font-bold text-slate-900">
                      {item.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full transition-all duration-200 ${
                        isOpen
                          ? "bg-brand-600 text-white rotate-45"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path
                          d="M7 1v12M1 7h12"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </button>

                  {isOpen && (
                    <div className="accordion-content-open px-6 pb-5">
                      <p className="text-sm leading-relaxed text-slate-600">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
