import {
  BrainCircuit,
  Search,
  Megaphone,
} from "lucide-react";

export const activities = [
  {
    id: 1,
    employee: "Business Strategist",
    action: "Created a business growth strategy",
    time: "10 minutes ago",
    status: "Completed" as const,
    icon: BrainCircuit,
  },
  {
    id: 2,
    employee: "Research Analyst",
    action: "Completed competitor analysis",
    time: "35 minutes ago",
    status: "Completed" as const,
    icon: Search,
  },
  {
    id: 3,
    employee: "Marketing Manager",
    action: "Prepared a marketing campaign plan",
    time: "1 hour ago",
    status: "In Progress" as const,
    icon: Megaphone,
  },
];