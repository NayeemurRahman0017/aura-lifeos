import type { Task } from "@/lib/types/task";

export const tasks: Task[] = [
  {
    id: "task-001",
    title: "Research productivity tools",
    description:
      "Explore productivity tools and identify useful features for AURA.",
    priority: "High",
    status: "In Progress",
    assignedTo: null,
    dueDate: "2026-11-15",
    createdAt: "2026-11-12T10:00:00.000Z",
    updatedAt: "2026-11-12T10:00:00.000Z",
    completedAt: null,
  },
  {
    id: "task-002",
    title: "Prepare weekly strategy",
    description:
      "Create a strategy for improving personal productivity.",
    priority: "Medium",
    status: "Pending",
    assignedTo: null,
    dueDate: "2026-11-16",
    createdAt: "2026-11-12T11:00:00.000Z",
    updatedAt: "2026-11-12T11:00:00.000Z",
    completedAt: null,
  },
  {
    id: "task-003",
    title: "Analyze recent activities",
    description:
      "Review recent activities and identify productivity patterns.",
    priority: "Low",
    status: "Completed",
    assignedTo: null,
    dueDate: null,
    createdAt: "2026-11-10T09:00:00.000Z",
    updatedAt: "2026-11-11T12:00:00.000Z",
    completedAt: "2026-11-11T12:00:00.000Z",
  },
];