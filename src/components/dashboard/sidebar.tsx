"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Workflow,
  BarChart3,
  Settings,
  Sparkles,
} from "lucide-react";

const menuItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "AI Employees",
    href: "/employees",
    icon: Users,
  },
  {
    title: "Workflows",
    href: "/workflows",
    icon: Workflow,
  },
  {
    title: "Analytics",
    href: "/analytics",
    icon: BarChart3,
  },
  {
    title: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-white/10 bg-[#0D101B] px-5 py-6">

      {/* Logo */}
      <Link href="/dashboard" className="mb-10 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-600">
          <Sparkles size={22} className="text-white" />
        </div>

        <div>
          <h1 className="text-2xl font-bold tracking-wide text-white">
            AURA
          </h1>
          <p className="text-xs text-gray-500">
            AI Business OS
          </p>
        </div>
      </Link>

      {/* Navigation */}
      <div className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
        Workspace
      </div>

      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-all ${
                isActive
                  ? "bg-purple-600/15 text-purple-400"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon size={19} />

              <span className="font-medium">
                {item.title}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="mt-auto rounded-xl border border-purple-500/20 bg-purple-500/5 p-4">
        <div className="mb-2 flex items-center gap-2">
          <Sparkles size={17} className="text-purple-400" />
          <span className="text-sm font-semibold text-white">
            AURA AI
          </span>
        </div>

        <p className="text-xs leading-5 text-gray-400">
          Your intelligent AI workforce is ready to work.
        </p>
      </div>

      <p className="mt-5 text-center text-xs text-gray-600">
        AURA v1.0.0
      </p>
    </aside>
  );
}