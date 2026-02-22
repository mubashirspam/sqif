import { TRUSTED_COMPANIES } from "@/constants/data";

export function TrustedBySection() {
  const doubled = [...TRUSTED_COMPANIES, ...TRUSTED_COMPANIES];

  return (
    <section className="relative overflow-hidden border-y border-slate-200/60 bg-gradient-to-r from-slate-50 via-white to-slate-50 py-14">
      {/* Subtle diagonal pattern */}
      <div className="bg-diagonal-lines pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex items-center justify-center gap-3">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-200" />
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            Candidates hired at leading companies
          </p>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-slate-200" />
        </div>
      </div>

      {/* Marquee strip */}
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-white to-transparent" />

        <div className="animate-marquee flex w-max items-center gap-16">
          {doubled.map((company, i) => (
            <div
              key={`${company.name}-${i}`}
              className="flex h-12 items-center justify-center px-2"
            >
              <span className="whitespace-nowrap font-display text-xl font-bold tracking-tight text-slate-300 transition-colors duration-300 hover:text-brand-500">
                {company.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
