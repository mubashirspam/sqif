import type { Service } from "@/types";

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group flex flex-col rounded-3xl border border-slate-200/60 bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-float">
      <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 text-2xl shadow-sm ring-1 ring-slate-100 transition-colors group-hover:bg-brand-50 group-hover:ring-brand-100">
        {service.icon}
      </div>
      <h3 className="font-display text-xl font-bold tracking-tight text-slate-900">
        {service.title}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-500">
        {service.description}
      </p>
      <ul className="mt-6 space-y-3">
        {service.points.map((point) => (
          <li key={point} className="flex items-center gap-3 text-sm font-medium text-slate-700">
            <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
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
            {point}
          </li>
        ))}
      </ul>
    </article>
  );
}
