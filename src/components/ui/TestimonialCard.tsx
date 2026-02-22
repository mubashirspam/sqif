import type { Testimonial } from "@/types";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((token) => token[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <article className="flex flex-col rounded-3xl border border-slate-200/60 bg-white p-7 shadow-card transition-shadow hover:shadow-float">
      <div className="mb-5 flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg key={i} width="16" height="16" viewBox="0 0 14 14" fill="none">
            <path
              d="M7 1l1.545 3.13L12 4.635l-2.5 2.435.59 3.43L7 8.885l-3.09 1.615.59-3.43L2 4.635l3.455-.505L7 1z"
              fill="#fbbf24"
            />
          </svg>
        ))}
      </div>
      <p className="flex-1 text-base leading-relaxed text-slate-700">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="mt-6 flex items-center gap-4">
        <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white shadow-sm">
          {getInitials(testimonial.name)}
        </div>
        <div>
          <p className="text-sm font-bold text-slate-900">{testimonial.name}</p>
          <p className="text-xs font-medium text-slate-500">{testimonial.role}</p>
        </div>
      </div>
    </article>
  );
}
