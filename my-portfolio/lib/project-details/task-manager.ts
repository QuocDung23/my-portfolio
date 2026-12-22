import type { ProjectDetail } from "./types";

export const taskManager: ProjectDetail = {
  id: "task-manager",
  name: "Task Manager",
  ownership: "personal",
  mark: "✓",
  repositories: {
    Frontend: "QuocDung23/Task-Manager-FE",
    Backend: "QuocDung23/Manager-Task",
  },
  backend: ["Express", "TypeScript", "Socket.IO", "Prisma", "PostgreSQL", "Swagger"],
  platforms: [
    {
      id: "task-manager",
      category: "Web",
      video: "/demos/task-manager-smooth.mp4",
      liveUrl: "https://task-manager-tau-tawny.vercel.app/",
      stack: ["React", "TypeScript", "Tailwind CSS"],
      technologies: ["React", "TypeScript", "Tailwind CSS", "dnd kit", "TanStack Query", "Zustand"],
    },
  ],
  architecture: {
    clients: [{ category: "Web", label: "React" }],
    gateway: "Express API + Socket.IO",
    service: "PostgreSQL",
    modules: ["Projects", "Boards", "Lists", "Tasks"],
  },
};
