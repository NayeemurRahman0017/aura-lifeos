import Sidebar from "@/components/dashboard/sidebar";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#080A12] text-white">
      <Sidebar />

      <div className="ml-64 p-10">
        <h1 className="text-3xl font-bold">
          Welcome to AURA
        </h1>

        <p className="mt-3 text-gray-400">
          Your AI Business Operating System.
        </p>
      </div>
    </main>
  );
}