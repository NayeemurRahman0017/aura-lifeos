import { Clock3 } from "lucide-react";

import { activities } from "@/lib/data/activities";

export default function ActivityList() {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0D101B] p-6">

      {/* Heading */}
      <div className="mb-6 flex items-center justify-between">

        <div>
          <h2 className="text-lg font-semibold text-white">
            Recent Activity
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Latest updates from your AI workforce.
          </p>
        </div>

        <Clock3 size={20} className="text-gray-500" />

      </div>

      {/* Activity Items */}
      <div className="space-y-5">

        {activities.map((activity) => {
          const Icon = activity.icon;

          return (
            <div
              key={activity.id}
              className="flex items-start gap-4"
            >

              {/* Icon */}
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-500/10">
                <Icon size={19} className="text-purple-400" />
              </div>

              {/* Details */}
              <div className="min-w-0 flex-1">

                <h3 className="text-sm font-medium text-white">
                  {activity.employee}
                </h3>

                <p className="mt-1 text-sm text-gray-400">
                  {activity.action}
                </p>

                <p className="mt-2 text-xs text-gray-500">
                  {activity.time}
                </p>

              </div>

              {/* Status */}
              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-xs ${
                  activity.status === "Completed"
                    ? "bg-emerald-500/10 text-emerald-400"
                    : "bg-yellow-500/10 text-yellow-400"
                }`}
              >
                {activity.status}
              </span>

            </div>
          );
        })}

      </div>
    </div>
  );
}