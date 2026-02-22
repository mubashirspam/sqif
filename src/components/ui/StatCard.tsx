import type { StatItem } from "@/types";

interface StatCardProps {
  stat: StatItem;
}

export function StatCard({ stat }: StatCardProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-5 text-center shadow-card transition hover:border-slate-300">
      <p className="font-display text-3xl font-bold tracking-tight text-slate-900">{stat.value}</p>
      <p className="mt-1.5 text-xs font-medium uppercase tracking-wider text-slate-500">{stat.label}</p>
    </div>
  );
}
