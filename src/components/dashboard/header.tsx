import {
  Bell,
  Search,
  ChevronDown,
  Sparkles,
} from "lucide-react";

export default function Header() {
  return (
    <header className="flex h-20 items-center justify-between border-b border-white/10 px-8">

      {/* Left Section */}
      <div>
        <h1 className="text-xl font-semibold text-white">
          Welcome back!
        </h1>

        <p className="text-sm text-gray-500">
          Here&apos;s what&apos;s happening with your business today.
        </p>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-5">

        {/* Search */}
        <div className="flex w-64 items-center gap-3 rounded-xl border border-white/10 bg-white/3 px-4 py-2.5">
          <Search size={18} className="text-gray-500" />

          <input
            type="text"
            placeholder="Search anything..."
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
          />

          <span className="rounded border border-white/10 px-1.5 py-0.5 text-xs text-gray-500">
            /
          </span>
        </div>

        {/* Notification */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-xl border border-white/10 p-2.5 text-gray-400 transition hover:bg-white/5 hover:text-white"
        >
          <Bell size={19} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-purple-500" />
        </button>

        {/* Profile */}
        <button
          type="button"
          className="flex items-center gap-3 rounded-xl p-1.5 transition hover:bg-white/5"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-linear-to-br from-purple-500 to-cyan-500">
            <Sparkles size={19} className="text-white" />
          </div>

          <div className="text-left">
            <p className="text-sm font-medium text-white">
              Admin User
            </p>

            <p className="text-xs text-gray-500">
              Workspace Owner
            </p>
          </div>

          <ChevronDown size={16} className="text-gray-500" />
        </button>

      </div>
    </header>
  );
}