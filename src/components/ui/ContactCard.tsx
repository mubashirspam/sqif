import type { ContactCard as ContactCardType } from "@/types";

interface ContactCardProps {
  card: ContactCardType;
}

export function ContactCard({ card }: ContactCardProps) {
  const isExternal = card.href.startsWith("http");

  return (
    <a
      href={card.href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className="group flex flex-col items-center justify-center rounded-2xl border border-slate-200/60 bg-white p-6 text-center shadow-card transition-all duration-200 hover:-translate-y-1 hover:border-brand-300 hover:shadow-float"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-50 text-2xl ring-1 ring-slate-100 transition-colors group-hover:bg-brand-50 group-hover:ring-brand-100">
        {card.icon}
      </span>
      <p className="mt-4 text-sm font-bold text-slate-900">{card.title}</p>
      <p className="mt-1 text-sm font-medium text-brand-600 transition-colors group-hover:text-brand-700">{card.value}</p>
    </a>
  );
}
