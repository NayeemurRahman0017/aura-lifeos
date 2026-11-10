import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

type EmployeeCardProps = {
  name: string;
  role: string;
  description: string;
  icon: LucideIcon;
  status: "Active" | "Idle";
  tasksCompleted: number;
  skills: string[];
};

export default function EmployeeCard({
  name,
  role,
  description,
  icon: Icon,
  status,
  tasksCompleted,
  skills,
}: EmployeeCardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0D101B] p-5 transition hover:border-purple-500/30">

      {/* Employee Information */}
      <div className="flex items-start justify-between">

        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10">
            <Icon size={23} className="text-purple-400" />
          </div>

          <div>
            <h3 className="font-semibold text-white">
              {name}
            </h3>

            <p className="text-xs text-gray-500">
              {role}
            </p>
          </div>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs ${
            status === "Active"
              ? "bg-emerald-500/10 text-emerald-400"
              : "bg-yellow-500/10 text-yellow-400"
          }`}
        >
          {status}
        </span>

      </div>

      {/* Description */}
      <p className="mt-5 min-h-12 text-sm leading-6 text-gray-400">
        {description}
      </p>

      {/* Skills */}
      <div className="mt-4 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="rounded-lg border border-white/10 px-2.5 py-1 text-xs text-gray-400"
          >
            {skill}
          </span>
        ))}
      </div>

      {/* Footer */}
      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">

        <p className="text-xs text-gray-500">
          {tasksCompleted} tasks completed
        </p>

        <button
          type="button"
          className="flex items-center gap-1 text-xs font-medium text-purple-400 transition hover:text-purple-300"
        >
          View Details
          <ArrowUpRight size={14} />
        </button>

      </div>

    </div>
  );
}