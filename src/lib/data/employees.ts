import {
  BrainCircuit,
  Search,
  Megaphone,
} from "lucide-react";

export const employees = [
  {
    id: "strategist",
    name: "Business Strategist",
    role: "Strategy Department",
    description:
      "Develops business strategies, identifies opportunities, and helps make smarter business decisions.",
    icon: BrainCircuit,
    status: "Active" as const,
    tasksCompleted: 42,
    skills: ["Planning", "Strategy", "Decision Making"],
  },
  {
    id: "researcher",
    name: "Research Analyst",
    role: "Research Department",
    description:
      "Researches market trends, analyzes competitors, and discovers valuable business insights.",
    icon: Search,
    status: "Active" as const,
    tasksCompleted: 36,
    skills: ["Market Research", "Analysis", "Competitors"],
  },
  {
    id: "marketer",
    name: "Marketing Manager",
    role: "Marketing Department",
    description:
      "Creates marketing strategies, plans campaigns, and discovers new ways to grow your business.",
    icon: Megaphone,
    status: "Idle" as const,
    tasksCompleted: 28,
    skills: ["Marketing", "Campaigns", "Growth"],
  },
];