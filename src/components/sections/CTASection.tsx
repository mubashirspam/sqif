"use client";

import { Button } from "@/components/ui/Button";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function CTASection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="py-24">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className={`relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-600 via-indigo-600 to-violet-700 px-8 py-20 text-center shadow-brand sm:px-16 ${isVisible ? "reveal-scale" : "opacity-0"}`}>
          {/* Modern abstract background glow */}
          <div className="absolute left-1/2 top-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-[100px]" />
          <div className="bg-grid-pattern absolute inset-0 -z-10 opacity-20 mix-blend-overlay" />
          {/* Dot pattern */}
          <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.1]" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />

          <div className="relative z-10 mx-auto max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-md shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse-glow" />
              <p className="text-xs font-semibold uppercase tracking-widest text-white">
                Take the next step
              </p>
            </div>
            
            <h2 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Your Dream Job is Just One Click Away
            </h2>
            
            <p className="mt-6 text-lg leading-relaxed text-brand-50 sm:text-xl">
              Join thousands of successful candidates who transformed their
              careers with SQIF. Start your journey today and unlock your true potential.
            </p>
            
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Button
                as="a"
                href="#contact"
                variant="primary"
                size="lg"
                className="h-14 bg-white px-8 text-brand-700 shadow-xl hover:bg-slate-50 border-transparent hover:border-transparent"
              >
                Get Started Now
              </Button>
              <Button
                as="a"
                href="#services"
                variant="outline"
                size="lg"
                className="h-14 border-white/30 bg-white/10 px-8 text-white backdrop-blur-md hover:border-white/50 hover:bg-white/20 hover:text-white"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
