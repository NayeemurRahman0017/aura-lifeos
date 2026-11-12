import Sidebar from "@/components/dashboard/sidebar";
import Header from "@/components/dashboard/header";
import StatCard from "@/components/dashboard/stat-card";
import AICommandCenter from "@/components/dashboard/ai-command-center";
import EmployeeCard from "@/components/dashboard/employee-card";
import { employees } from "@/lib/data/employees";
import ActivityList from "@/components/dashboard/activity-list";

import {
  Users,
  Workflow,
  CheckCircle,
  Clock,
} from "lucide-react";

const stats = [
  {
    title: "Total AI Employees",
    value: "03",
    change: "+2",
    description: "from last month",
    icon: Users,
  },
  {
    title: "Active Workflows",
    value: "12",
    change: "+15%",
    description: "from last month",
    icon: Workflow,
  },
  {
    title: "Tasks Completed",
    value: "248",
    change: "+18%",
    description: "from last month",
    icon: CheckCircle,
  },
  {
    title: "Time Saved",
    value: "32h",
    change: "+12%",
    description: "from last month",
    icon: Clock,
  },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#080A12] text-white">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="ml-64">

        {/* Header */}
        <Header />

        <div className="p-8">

          {/* Page Heading */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold">
              Dashboard Overview
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              Monitor your AI workforce and business performance.
            </p>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

            {stats.map((stat) => (
              <StatCard
                key={stat.title}
                title={stat.title}
                value={stat.value}
                change={stat.change}
                description={stat.description}
                icon={stat.icon}
              />
            ))}

          </div>
     {/* AI Command Center */}
      <AICommandCenter />
      {/* AI Workforce */}
<section className="mt-10">

  <div className="mb-6 flex items-center justify-between">

    <div>
      <h2 className="text-xl font-bold text-white">
        Your AI Workforce
      </h2>

      <p className="mt-1 text-sm text-gray-400">
        Meet your specialized AI employees.
      </p>
    </div>

    <span className="text-sm text-purple-400">
      03 Employees
    </span>

  </div>

  <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 2xl:grid-cols-3">

    {employees.map((employee) => (
      <EmployeeCard
        key={employee.id}
        name={employee.name}
        role={employee.role}
        description={employee.description}
        icon={employee.icon}
        status={employee.status}
        tasksCompleted={employee.tasksCompleted}
        skills={employee.skills} id={""}      />
    ))}

  </div>

</section>
{/* Recent Activity */}
<section className="mt-10">
  <ActivityList />
</section>

        </div>
      </div>
    </main>
  );
}