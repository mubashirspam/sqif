"use client";

import { TESTIMONIALS } from "@/constants/data";
import { useScrollReveal } from "@/hooks/useScrollReveal";

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((t) => t[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function TestimonialsSection() {
  const featured = TESTIMONIALS[0];
  const rest = TESTIMONIALS.slice(1);
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="testimonials" className="relative overflow-hidden bg-slate-50 py-32">
      {/* Background patterns */}
      <div className="bg-radial-glow pointer-events-none absolute inset-0" />
      <div className="bg-diagonal-lines pointer-events-none absolute inset-0 opacity-20" />
      <div className="pointer-events-none absolute -right-40 top-1/4 h-[400px] w-[400px] rounded-full bg-gradient-to-bl from-amber-100/20 to-transparent blur-3xl" />

      <div ref={ref} className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className={`mx-auto mb-20 max-w-2xl text-center ${isVisible ? "reveal-up" : "opacity-0"}`}>
          {/* Illustration */}
          <div className="mx-auto mb-6 flex items-center justify-center">
            <svg width="56" height="56" viewBox="0 0 56 56" fill="none" className="text-brand-500">
              <path d="M12 20c0-4.418 3.582-8 8-8h4v16H12V20z" stroke="currentColor" strokeWidth="2" opacity="0.4" />
              <path d="M32 20c0-4.418 3.582-8 8-8h4v16H32V20z" stroke="currentColor" strokeWidth="2" opacity="0.6" />
              <circle cx="18" cy="38" r="4" fill="currentColor" opacity="0.15" />
              <circle cx="38" cy="38" r="4" fill="currentColor" opacity="0.25" />
              <path d="M14 44h8M34 44h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
            </svg>
          </div>
          <div className="mb-4 inline-flex rounded-full border border-brand-200/50 bg-brand-50 px-3 py-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
              Testimonials
            </p>
          </div>
          <h2 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            Loved by <span className="text-gradient">thousands</span> of candidates
          </h2>
        </div>

        {/* Featured testimonial — full width, large */}
        <div className={`mb-10 rounded-[2rem] border border-slate-200/60 bg-white p-10 shadow-card sm:p-14 ${isVisible ? "reveal-scale" : "opacity-0"}`} style={{ animationDelay: "200ms" }}>
          <div className="flex flex-col items-start gap-10 lg:flex-row lg:items-center lg:gap-16">
            <div className="flex-1">
              <div className="mb-6 flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} width="24" height="24" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M7 1l1.545 3.13L12 4.635l-2.5 2.435.59 3.43L7 8.885l-3.09 1.615.59-3.43L2 4.635l3.455-.505L7 1z"
                      fill="#fbbf24"
                    />
                  </svg>
                ))}
              </div>
              <blockquote className="font-display text-2xl font-bold leading-snug tracking-tight text-slate-900 sm:text-3xl">
                &ldquo;{featured.quote}&rdquo;
              </blockquote>
            </div>
            <div className="flex flex-shrink-0 items-center gap-5">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-600 text-lg font-bold text-white shadow-brand">
                {getInitials(featured.name)}
              </div>
              <div>
                <p className="text-lg font-bold text-slate-900">{featured.name}</p>
                <p className="text-sm font-medium text-slate-500">{featured.role}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Grid of smaller testimonials — masonry-like with varied heights */}
        <div className="columns-1 gap-6 space-y-6 md:columns-2 lg:columns-3">
          {rest.map((t) => (
            <div
              key={`${t.name}-${t.role}`}
              className="break-inside-avoid rounded-2xl border border-slate-200/60 bg-white p-6 shadow-card transition-shadow hover:shadow-float"
            >
              <div className="mb-4 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path
                      d="M7 1l1.545 3.13L12 4.635l-2.5 2.435.59 3.43L7 8.885l-3.09 1.615.59-3.43L2 4.635l3.455-.505L7 1z"
                      fill="#fbbf24"
                    />
                  </svg>
                ))}
              </div>
              <p className="text-sm leading-relaxed text-slate-700">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                  {getInitials(t.name)}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">{t.name}</p>
                  <p className="text-xs font-medium text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
