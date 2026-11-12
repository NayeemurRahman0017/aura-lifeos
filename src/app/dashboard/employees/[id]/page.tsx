import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Sparkles } from "lucide-react";

import { employees } from "@/lib/data/employees";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EmployeeDetailsPage({ params }: Props) {
  const { id } = await params;

  const employee = employees.find((item) => item.id === id);

  if (!employee) {
    notFound();
  }

  const EmployeeIcon = employee.icon;

  return (
    <div className="mx-auto max-w-6xl space-y-8">

      {/* Back Button */}
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-white"
      >
        <ArrowLeft size={17} />
        Back to Dashboard
      </Link>

      {/* Employee Profile */}
      <section className="rounded-2xl border border-white/10 bg-[#0B0F19] p-8">

        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">

          {/* Employee Icon */}
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-violet-600/15 text-violet-400">
            <EmployeeIcon size={38} />
          </div>

          {/* Employee Information */}
          <div className="flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-3">

              <h1 className="text-2xl font-bold text-white">
                {employee.name}
              </h1>

              <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                {employee.status}
              </span>

            </div>

            <p className="text-violet-400">
              {employee.role}
            </p>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-400">
              {employee.description}
            </p>
          </div>

        </div>

      </section>

      {/* Performance Overview */}
      <section>
        <h2 className="mb-5 text-lg font-semibold text-white">
          Performance Overview
        </h2>

        <div className="grid gap-5 sm:grid-cols-2">

          <div className="rounded-2xl border border-white/10 bg-[#0B0F19] p-6">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
              <CheckCircle2 size={21} />
            </div>

            <p className="text-sm text-gray-500">
              Completed Tasks
            </p>

            <h3 className="mt-2 text-3xl font-bold text-white">
              {employee.tasksCompleted}
            </h3>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0B0F19] p-6">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
              <Sparkles size={21} />
            </div>

            <p className="text-sm text-gray-500">
              Available Skills
            </p>

            <h3 className="mt-2 text-3xl font-bold text-white">
              {employee.skills.length}
            </h3>
          </div>

        </div>
      </section>

      {/* Skills */}
      <section className="rounded-2xl border border-white/10 bg-[#0B0F19] p-6">

        <h2 className="mb-5 text-lg font-semibold text-white">
          Skills & Capabilities
        </h2>

        <div className="flex flex-wrap gap-3">
          {employee.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-xl border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm text-violet-300"
            >
              {skill}
            </span>
          ))}
        </div>

      </section>

      {/* Task History */}
      <section className="rounded-2xl border border-white/10 bg-[#0B0F19] p-6">

        <h2 className="mb-5 text-lg font-semibold text-white">
          Task History
        </h2>

        <div className="py-8 text-center">
          <CheckCircle2
            size={32}
            className="mx-auto mb-3 text-gray-600"
          />

          <p className="text-sm text-gray-400">
            No task history available yet.
          </p>

          <p className="mt-1 text-xs text-gray-600">
            Task execution history will appear here.
          </p>
        </div>

      </section>

    </div>
  );
}