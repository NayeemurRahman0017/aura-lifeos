import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

type StatCardProps = {
  title: string;
  value: string;
  change: string;
  description: string;
  icon: LucideIcon;
};

export default function StatCard({
  title,
  value,
  change,
  description,
  icon: Icon,
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0D101B] p-5 transition hover:border-purple-500/30">

      {/* Card Header */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-400">
          {title}
        </p>

        <div className="rounded-xl bg-purple-500/10 p-2.5">
          <Icon size={20} className="text-purple-400" />
        </div>
      </div>

      {/* Value */}
      <h3 className="mt-5 text-3xl font-bold text-white">
        {value}
      </h3>

      {/* Footer */}
      <div className="mt-4 flex items-center gap-2">
        <span className="flex items-center gap-1 text-xs font-medium text-emerald-400">
          <ArrowUpRight size={14} />
          {change}
        </span>

        <span className="text-xs text-gray-500">
          {description}
        </span>
      </div>

    </div>
  );
}