"use client";

import {
  Bell,
  Search,
  ChevronDown,
  Menu,
} from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-19 items-center justify-between border-b border-white/[0.07] bg-[#0B0D17]/90 px-5 backdrop-blur-xl md:px-8">
      <div className="flex items-center gap-3">
        <button className="text-slate-400 lg:hidden">
          <Menu className="h-5 w-5" />
        </button>

        <div className="relative hidden w-64 sm:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />

          <input
            type="text"
            placeholder="Search anything..."
            className="h-10 w-full rounded-lg border border-white/8 bg-white/3 pl-10 pr-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-violet-500/50"
          />
        </div>

        <span className="text-sm font-medium text-white sm:hidden">
          AURA Workspace
        </span>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-white/8 text-slate-400 hover:bg-white/5 hover:text-white">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-violet-500 ring-2 ring-[#0B0D17]" />
        </button>

        <div className="flex cursor-pointer items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-linear-to-br from-violet-500 to-blue-500 text-sm font-semibold text-white">
            A
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-medium text-white">Admin</p>
            <p className="text-[11px] text-slate-500">Workspace owner</p>
          </div>

          <ChevronDown className="hidden h-4 w-4 text-slate-500 sm:block" />
        </div>
      </div>
    </header>
  );
}