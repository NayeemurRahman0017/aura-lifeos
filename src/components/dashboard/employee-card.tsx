
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";

type EmployeeCardProps = {
  id: string;
  name: string;
  role: string;
  description: string;
  icon: LucideIcon;
  status: "Active" | "Idle";
  tasksCompleted: number;
  skills: string[];
};

export default function EmployeeCard({
  id,
  name,
  role,
  description,
  icon: Icon,
  status,
  tasksCompleted,
  skills,
}: EmployeeCardProps) {
  return (
    <div className="group rounded-2xl border border-white/10 bg-[#0B0F19] p-5 transition-all duration-300 hover:border-violet-500/30 hover:bg-white/2">

      {/* Header */}
      <div className="mb-5 flex items-start justify-between">

        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
            <Icon size={24} />
          </div>

          <div>
            <h3 className="font-semibold text-white">
              {name}
            </h3>

            <p className="text-sm text-gray-500">
              {role}
            </p>
          </div>
        </div>

        {/* Status */}
        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${
            status === "Active"
              ? "bg-emerald-500/10 text-emerald-400"
              : "bg-gray-500/10 text-gray-400"
          }`}
        >
          {status}
        </span>

      </div>

      {/* Description */}
      <p className="mb-5 text-sm leading-6 text-gray-400">
        {description}
      </p>

      {/* Skills */}
      <div className="mb-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
          Skills
        </p>

        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="rounded-lg border border-white/10 bg-white/3 px-3 py-1.5 text-xs text-gray-400"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-white/10 pt-4">

        <div>
          <p className="text-xs text-gray-500">
            Tasks Completed
          </p>

          <p className="mt-1 text-lg font-semibold text-white">
            {tasksCompleted}
          </p>
        </div>

        {/* Details Link */}
        <Link
          href={`/dashboard/employees/${id}`}
          className="inline-flex items-center gap-2 rounded-lg bg-violet-600/10 px-4 py-2 text-sm font-medium text-violet-400 transition hover:bg-violet-600/20"
        >
          View Details
          <ArrowUpRight
            size={16}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>

      </div>
    </div>
  );
}
