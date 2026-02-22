"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const FEATURES = [
  {
    icon: "🎯",
    title: "Personalized Approach",
    description: "Every preparation plan is tailored to your unique career goals, industry, and experience level.",
  },
  {
    icon: "👨‍🏫",
    title: "Industry Experts",
    description: "Learn from hiring managers and senior professionals at Fortune 500 companies.",
  },
  {
    icon: "📈",
    title: "Proven Success",
    description: "92% of our candidates receive job offers within 6 weeks of completing the program.",
  },
  {
    icon: "🤝",
    title: "Community Support",
    description: "Join a network of 10,000+ professionals sharing tips, referrals, and encouragement.",
  },
];

export function AboutSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="relative overflow-hidden bg-white py-32">
      {/* Background patterns */}
      <div className="bg-diagonal-lines pointer-events-none absolute inset-0 opacity-30" />
      <div className="pointer-events-none absolute -left-60 top-1/3 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-brand-100/25 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute -right-60 bottom-1/4 h-[400px] w-[400px] rounded-full bg-gradient-to-tl from-violet-100/20 to-transparent blur-3xl" />

      <div ref={ref} className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        {/* Top: image + text side by side */}
        <div className="mb-24 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left — image collage */}
          <div className={`relative ${isVisible ? "reveal-left" : "opacity-0"}`}>
            <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-br from-brand-100/60 to-brand-50/40 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-slate-200/60 shadow-float">
              <Image
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80"
                alt="Team discussing strategy in an office"
                width={1200}
                height={800}
                className="h-[400px] w-full object-cover transition-transform duration-700 hover:scale-105 sm:h-[500px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />

              {/* Overlay stat card */}
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between rounded-2xl bg-white/90 p-5 shadow-float backdrop-blur-md">
                <div>
                  <p className="font-display text-3xl font-extrabold text-slate-900">92%</p>
                  <p className="text-sm font-medium text-slate-500">Offer conversion rate</p>
                </div>
                <div className="h-12 w-px bg-slate-200" />
                <div>
                  <p className="font-display text-3xl font-extrabold text-slate-900">10k+</p>
                  <p className="text-sm font-medium text-slate-500">Candidates placed</p>
                </div>
                <div className="h-12 w-px bg-slate-200" />
                <div>
                  <p className="font-display text-3xl font-extrabold text-slate-900">500+</p>
                  <p className="text-sm font-medium text-slate-500">Expert mentors</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right — text content */}
          <div className={`${isVisible ? "reveal-right" : "opacity-0"}`} style={{ animationDelay: "200ms" }}>
            {/* Illustration */}
            <div className="mb-6">
              <svg width="56" height="56" viewBox="0 0 56 56" fill="none" className="text-brand-500">
                <rect x="4" y="4" width="48" height="48" rx="12" stroke="currentColor" strokeWidth="2" opacity="0.2" />
                <path d="M20 28l6 6 10-12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="44" cy="12" r="6" fill="currentColor" opacity="0.15" stroke="currentColor" strokeWidth="1.5" />
                <path d="M42 12h4M44 10v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <div className="mb-4 inline-flex rounded-full border border-brand-200/50 bg-brand-50 px-3 py-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-600">
                About SQIF
              </p>
            </div>
            <h2 className="font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Empowering careers through technology
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-slate-500">
              SQIF was born from the belief that everyone deserves the
              opportunity to showcase their true potential. We combine
              cutting-edge AI with human expertise to bridge the gap between
              talent and opportunity.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-500">
              Our platform has helped professionals across 50+ industries land
              roles at companies like Google, Microsoft, Amazon, and hundreds
              more. Whether you&apos;re a fresh graduate or a seasoned
              professional, SQIF adapts to your journey.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button as="a" href="#contact" variant="primary" size="lg">
                Join SQIF Today
              </Button>
              <Button as="a" href="#how-it-works" variant="outline" size="lg">
                See How It Works
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom: feature grid — horizontal cards, not just boxes */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, index) => (
            <div
              key={feature.title}
              className={`group relative overflow-hidden rounded-3xl border border-slate-200/60 bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-float ${isVisible ? "reveal-up" : "opacity-0"}`}
              style={{ animationDelay: `${400 + index * 100}ms` }}
            >
              {/* Number watermark */}
              <span className="pointer-events-none absolute -right-2 -top-4 font-display text-[80px] font-extrabold leading-none text-slate-100 transition-colors group-hover:text-brand-100">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="relative z-10">
                <span className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 text-2xl ring-1 ring-slate-100 transition-colors group-hover:bg-brand-50 group-hover:ring-brand-100">
                  {feature.icon}
                </span>
                <h3 className="font-display text-lg font-bold tracking-tight text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
