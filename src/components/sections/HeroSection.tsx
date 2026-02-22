"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { StatCard } from "@/components/ui/StatCard";
import { ROTATING_PHRASES, STATS } from "@/constants/data";

export function HeroSection() {
  const [activePhrase, setActivePhrase] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActivePhrase((current) => (current + 1) % ROTATING_PHRASES.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="relative mx-auto max-w-7xl px-4 pb-20 pt-12 sm:px-6 md:pt-20">
      {/* Decorative backgrounds */}
      <div className="bg-grid-pattern absolute inset-0 -z-10 opacity-60" />
      <div className="bg-mesh pointer-events-none absolute inset-0 -z-10" />
      <div className="pointer-events-none absolute -left-40 -top-40 -z-10 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-brand-200/40 to-brand-400/10 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-20 -right-40 -z-10 h-[400px] w-[400px] rounded-full bg-gradient-to-tl from-violet-200/30 to-brand-300/10 blur-[80px]" />
      {/* Shimmer line */}
      <div className="shimmer-line absolute left-0 right-0 top-1/2 -z-10 h-px" />

      <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Left column */}
        <div className="relative z-10">
          <Badge className="bg-white/80 backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-brand-500 animate-pulse-glow" />
            Your Dream Job Awaits
          </Badge>

          <h1 className="mt-8 text-balance font-display text-5xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
            Your platform to{" "}
            <span className="relative inline-block whitespace-nowrap text-brand-600">
              <span
                key={ROTATING_PHRASES[activePhrase]}
                className="phrase-animate inline-block"
              >
                {ROTATING_PHRASES[activePhrase]}
              </span>
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-slate-600">
            SQIF empowers candidates with AI-powered mock interviews, expert
            guidance, and personalized career coaching — so you walk into every
            interview with absolute confidence.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button as="a" href="#contact" variant="primary" size="lg">
              Start Your Journey
            </Button>
            <Button as="a" href="#services" variant="outline" size="lg" className="bg-white/80 backdrop-blur-md">
              Explore Services
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-4 border-t border-slate-200/60 pt-10">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl font-bold tracking-tight text-slate-900">{stat.value}</p>
                <p className="mt-1 text-sm font-medium text-slate-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right column — visual card */}
        <div className="relative z-10">
          {/* Decorative glow behind the image */}
          <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-brand-100 to-brand-50 opacity-50 blur-2xl" />
          
          <div className="relative overflow-hidden rounded-[2rem] border border-slate-200/60 bg-white/60 p-4 shadow-float backdrop-blur-xl">
            <div className="relative overflow-hidden rounded-[1.5rem] bg-slate-900 ring-1 ring-slate-900/5">
              <Image
                src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80"
                alt="Candidate in a live interview session"
                width={1200}
                height={900}
                className="h-[320px] w-full object-cover opacity-90 transition-opacity hover:opacity-100 sm:h-[400px]"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
              
              {/* Top pill */}
              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md ring-1 ring-white/20">
                <span className="flex h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse-glow" />
                Live AI Session
              </div>
              
              {/* Bottom stats overlay */}
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap gap-2">
                <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md ring-1 ring-white/20">
                  <span className="text-brand-300">Video Score</span> 80%
                </div>
                <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md ring-1 ring-white/20">
                  <span className="text-brand-300">Speech Map</span> 75%
                </div>
              </div>
            </div>

            {/* AI Assistant Chat UI */}
            <div className="mt-4 flex gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-brand-600 text-white shadow-brand">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 8V4H8" />
                  <rect width="16" height="12" x="4" y="8" rx="2" />
                  <path d="M2 14h2" />
                  <path d="M20 14h2" />
                  <path d="M15 13v2" />
                  <path d="M9 13v2" />
                </svg>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold text-slate-900">AI Coach</p>
                  <span className="text-xs text-slate-400">Just now</span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  Great start! You hit the key metrics. For the next question about leadership, try using the STAR method.
                </p>
              </div>
            </div>
          </div>

          {/* Floating chips */}
          <div className="float-slow absolute -left-6 top-20 hidden items-center gap-2 rounded-full border border-slate-200/60 bg-white/90 px-4 py-2 text-sm font-semibold text-slate-800 shadow-float backdrop-blur-md md:flex">
            👔 For Recruiters
          </div>
          <div className="float-slower absolute -right-6 bottom-32 hidden items-center gap-2 rounded-full border border-slate-200/60 bg-white/90 px-4 py-2 text-sm font-semibold text-slate-800 shadow-float backdrop-blur-md md:flex">
            🌟 For Candidates
          </div>
        </div>
      </div>
    </section>
  );
}
