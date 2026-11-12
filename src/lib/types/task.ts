export type TaskPriority = "Low" | "Medium" | "High" | "Urgent";

export type TaskStatus =
  | "Pending"
  | "In Progress"
  | "Completed"
  | "Cancelled";

export interface Task {
  id: string;
  title: string;
  description: string;

  priority: TaskPriority;
  status: TaskStatus;

  assignedTo: string | null;

  dueDate: string | null;

  createdAt: string;
  updatedAt: string;

  completedAt: string | null;
}