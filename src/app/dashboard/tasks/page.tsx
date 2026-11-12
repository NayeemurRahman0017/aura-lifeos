"use client";

import { useMemo, useState } from "react";
import type { FormEvent } from "react";

import {
  Search,
  CheckCircle2,
  Clock,
  ListTodo,
  PlayCircle,
  CalendarDays,
  CircleAlert,
  Plus,
  X,
  Pencil,
  Trash2,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import { tasks as initialTasks } from "@/lib/data/tasks";

import type {
  Task,
  TaskStatus,
  TaskPriority,
} from "@/lib/types/task";

// Form Data Type
type TaskFormData = {
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  assignedTo: string;
  dueDate: string;
};

// Empty Form
const emptyForm: TaskFormData = {
  title: "",
  description: "",
  priority: "Medium",
  status: "Pending",
  assignedTo: "",
  dueDate: "",
};

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState<TaskFormData>(emptyForm);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);

  // Task Statistics
  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  // Search and Filtering
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || task.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" ||
        task.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [tasks, search, statusFilter, priorityFilter]);

  // Reset Form and Close Modal
  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTaskId(null);
    setFormData(emptyForm);
  };

  // Open Create Task Modal
  const openCreateModal = () => {
    setEditingTaskId(null);
    setFormData(emptyForm);
    setIsModalOpen(true);
  };

  // Handle Form Input
  const handleInputChange = (
    field: keyof TaskFormData,
    value: string
  ) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // Create or Update Task
  const handleSubmitTask = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.description.trim()) {
      return;
    }

    const now = new Date().toISOString();

    if (editingTaskId) {
      // Update Existing Task
      setTasks((previousTasks) =>
        previousTasks.map((task) => {
          if (task.id !== editingTaskId) return task;

          return {
            ...task,
            title: formData.title.trim(),
            description: formData.description.trim(),
            priority: formData.priority,
            status: formData.status,
            assignedTo: formData.assignedTo.trim() || null,
            dueDate: formData.dueDate || null,
            updatedAt: now,
            completedAt:
              formData.status === "Completed"
                ? task.completedAt ?? now
                : null,
          };
        })
      );
    } else {
      // Create New Task
      const newTask: Task = {
        id: crypto.randomUUID(),
        title: formData.title.trim(),
        description: formData.description.trim(),
        priority: formData.priority,
        status: formData.status,
        assignedTo: formData.assignedTo.trim() || null,
        dueDate: formData.dueDate || null,
        createdAt: now,
        updatedAt: now,
        completedAt:
          formData.status === "Completed" ? now : null,
      };

      setTasks((previousTasks) => [newTask, ...previousTasks]);
    }

    closeModal();

    // Reset Filters
    setSearch("");
    setStatusFilter("All");
    setPriorityFilter("All");
  };

  // Open Edit Task Modal
  const handleEditTask = (task: Task) => {
    setEditingTaskId(task.id);

    setFormData({
      title: task.title,
      description: task.description,
      priority: task.priority,
      status: task.status,
      assignedTo: task.assignedTo ?? "",
      dueDate: task.dueDate ?? "",
    });

    setIsModalOpen(true);
  };

  // Delete Task
  const handleDeleteTask = (taskId: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== taskId)
    );
  };

  // Update Task Status
  const updateTaskStatus = (
    taskId: string,
    newStatus: TaskStatus
  ) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) => {
        if (task.id !== taskId) return task;

        const now = new Date().toISOString();

        return {
          ...task,
          status: newStatus,
          updatedAt: now,
          completedAt:
            newStatus === "Completed"
              ? task.completedAt ?? now
              : null,
        };
      })
    );
  };

  // Priority Colors
  const priorityStyles: Record<TaskPriority, string> = {
    Low: "bg-gray-500/10 text-gray-400",
    Medium: "bg-blue-500/10 text-blue-400",
    High: "bg-orange-500/10 text-orange-400",
    Urgent: "bg-red-500/10 text-red-400",
  };

  // Status Colors
  const statusStyles: Record<TaskStatus, string> = {
    Pending: "bg-yellow-500/10 text-yellow-400",
    "In Progress": "bg-blue-500/10 text-blue-400",
    Completed: "bg-emerald-500/10 text-emerald-400",
    Cancelled: "bg-gray-500/10 text-gray-400",
  };

  return (
    <div className="mx-auto max-w-7xl space-y-8">

      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm text-violet-400">
            Workspace / Tasks
          </p>

          <h1 className="text-3xl font-bold text-white">
            Task Management
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Organize, track and manage your daily tasks.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-500"
        >
          <Plus size={18} />
          Create Task
        </button>
      </div>

      {/* Statistics */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Tasks"
          value={totalTasks}
          icon={ListTodo}
          color="violet"
        />

        <StatCard
          title="Pending"
          value={pendingTasks}
          icon={Clock}
          color="yellow"
        />

        <StatCard
          title="In Progress"
          value={inProgressTasks}
          icon={PlayCircle}
          color="blue"
        />

        <StatCard
          title="Completed"
          value={completedTasks}
          icon={CheckCircle2}
          color="emerald"
        />
      </div>

      {/* Task List */}
      <section className="rounded-2xl border border-white/10 bg-[#0B0F19] p-6">

        {/* Section Header */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-white">
            All Tasks
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Manage and monitor your task progress.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-6 flex flex-col gap-3 lg:flex-row">

          {/* Search */}
          <div className="flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-white/3 px-4 py-3">
            <Search size={18} className="text-gray-500" />

            <input
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
            />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-sm text-gray-300 outline-none"
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
            <option value="Cancelled">Cancelled</option>
          </select>

          {/* Priority Filter */}
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-sm text-gray-300 outline-none"
          >
            <option value="All">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Urgent">Urgent</option>
          </select>
        </div>

        {/* Tasks */}
        <div className="space-y-3">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <div
                key={task.id}
                className="rounded-xl border border-white/10 bg-white/2 p-5 transition hover:border-violet-500/20"
              >
                <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">

                  {/* Task Information */}
                  <div className="flex-1">
                    <div className="mb-2 flex flex-wrap items-center gap-3">
                      <h3 className="font-semibold text-white">
                        {task.title}
                      </h3>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${priorityStyles[task.priority]}`}
                      >
                        {task.priority}
                      </span>
                    </div>

                    <p className="mb-3 text-sm leading-6 text-gray-500">
                      {task.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                      <span className="flex items-center gap-2">
                        <CalendarDays size={14} />

                        {task.dueDate
                          ? new Date(
                              `${task.dueDate}T00:00:00`
                            ).toLocaleDateString()
                          : "No deadline"}
                      </span>

                      <span>
                        Assigned: {task.assignedTo ?? "Unassigned"}
                      </span>
                    </div>
                  </div>

                  {/* Task Actions */}
                  <div className="flex flex-wrap items-center gap-3">

                    <span
                      className={`rounded-full px-3 py-2 text-xs font-medium ${statusStyles[task.status]}`}
                    >
                      {task.status}
                    </span>

                    {/* Status Update */}
                    <select
                      value={task.status}
                      onChange={(e) =>
                        updateTaskStatus(
                          task.id,
                          e.target.value as TaskStatus
                        )
                      }
                      aria-label={`Update status for ${task.title}`}
                      className="max-w-36 rounded-lg border border-white/10 bg-[#111827] px-3 py-2 text-xs text-gray-300 outline-none"
                    >
                      <option value="Pending">Pending</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>

                    {/* Edit Button */}
                    <button
                      onClick={() => handleEditTask(task)}
                      title="Edit Task"
                      aria-label={`Edit ${task.title}`}
                      className="rounded-lg border border-white/10 p-2 text-blue-400 transition hover:bg-blue-500/10"
                    >
                      <Pencil size={16} />
                    </button>

                    {/* Delete Button */}
                    <button
                      onClick={() => handleDeleteTask(task.id)}
                      title="Delete Task"
                      aria-label={`Delete ${task.title}`}
                      className="rounded-lg border border-white/10 p-2 text-red-400 transition hover:bg-red-500/10"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="py-16 text-center">
              <CircleAlert
                size={32}
                className="mx-auto mb-3 text-gray-600"
              />

              <h3 className="font-medium text-white">
                No tasks found
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Try changing your search or filters.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-6 border-t border-white/10 pt-5">
          <p className="text-xs text-gray-500">
            Showing {filteredTasks.length} of {totalTasks} tasks
          </p>
        </div>
      </section>

      {/* Create / Edit Task Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm">

          <div className="my-auto w-full max-w-xl rounded-2xl border border-white/10 bg-[#0B0F19] p-6 shadow-2xl">

            {/* Modal Header */}
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-white">
                  {editingTaskId ? "Edit Task" : "Create New Task"}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {editingTaskId
                    ? "Update your task information."
                    : "Add a new task to your workspace."}
                </p>
              </div>

              <button
                onClick={closeModal}
                className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmitTask}
              className="space-y-5"
            >

              {/* Task Title */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Task Title *
                </label>

                <input
                  type="text"
                  required
                  maxLength={100}
                  placeholder="Enter task title"
                  value={formData.title}
                  onChange={(e) =>
                    handleInputChange("title", e.target.value)
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-sm text-white outline-none transition focus:border-violet-500"
                />
              </div>

              {/* Description */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Description *
                </label>

                <textarea
                  required
                  rows={3}
                  maxLength={500}
                  placeholder="Describe your task..."
                  value={formData.description}
                  onChange={(e) =>
                    handleInputChange("description", e.target.value)
                  }
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-sm text-white outline-none transition focus:border-violet-500"
                />
              </div>

              {/* Priority and Status */}
              <div className="grid gap-4 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300">
                    Priority
                  </label>

                  <select
                    value={formData.priority}
                    onChange={(e) =>
                      handleInputChange("priority", e.target.value)
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-sm text-gray-300 outline-none focus:border-violet-500"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Urgent">Urgent</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-300">
                    Status
                  </label>

                  <select
                    value={formData.status}
                    onChange={(e) =>
                      handleInputChange("status", e.target.value)
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-sm text-gray-300 outline-none focus:border-violet-500"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              {/* Assigned Employee */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Assigned To
                </label>

                <input
                  type="text"
                  placeholder="Enter employee name (optional)"
                  value={formData.assignedTo}
                  onChange={(e) =>
                    handleInputChange("assignedTo", e.target.value)
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-sm text-white outline-none focus:border-violet-500"
                />
              </div>

              {/* Due Date */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-300">
                  Due Date
                </label>

                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) =>
                    handleInputChange("dueDate", e.target.value)
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-sm text-gray-300 outline-none focus:border-violet-500"
                />
              </div>

              {/* Buttons */}
              <div className="flex flex-col-reverse gap-3 border-t border-white/10 pt-5 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-xl border border-white/10 px-5 py-3 text-sm font-medium text-gray-400 transition hover:bg-white/5 hover:text-white"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-500"
                >
                  {editingTaskId ? (
                    <Pencil size={17} />
                  ) : (
                    <Plus size={17} />
                  )}

                  {editingTaskId ? "Save Changes" : "Create Task"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}


// Reusable Statistics Card
function StatCard({
  title,
  value,
  icon: Icon,
  color,
}: {
  title: string;
  value: number;
  icon: LucideIcon;
  color: string;
}) {
  const colors: Record<string, string> = {
    violet: "bg-violet-500/10 text-violet-400",
    yellow: "bg-yellow-500/10 text-yellow-400",
    blue: "bg-blue-500/10 text-blue-400",
    emerald: "bg-emerald-500/10 text-emerald-400",
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-[#0B0F19] p-5">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-gray-500">
          {title}
        </p>

        <div className={`rounded-xl p-3 ${colors[color]}`}>
          <Icon size={20} />
        </div>
      </div>

      <h3 className="text-3xl font-bold text-white">
        {value}
      </h3>
    </div>
  );
}