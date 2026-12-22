import type { ProjectDetail } from "./types";

export const bkpractice: ProjectDetail = {
  id: "bkpractice",
  name: "BKPractice",
  ownership: "team",
  mark: "BK",
  repositories: {
    Web: "DuongPham-Barca/BKPratice-frontend",
    Mobile: "QuocDung23/BKPractice-mobile",
    Backend: "DuongPham-Barca/BKPractice-backend",
  },
  backend: ["NestJS", "TypeORM", "PostgreSQL", "RabbitMQ", "Docker"],
  platforms: [
    {
      id: "bkpractice",
      category: "Web",
      video: "/demos/bkpractice-demo.mp4",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "NestJS"],
      liveUrl: "https://bkpractice.duckdns.org/",
      technologies: ["Next.js App Router", "TypeScript", "Tailwind CSS", "shadcn/ui", "TanStack Query"],
    },
    {
      id: "bkpractice-ios",
      category: "Mobile",
      video: "/demos/bkpractice-ios.mp4",
      stack: ["React Native", "Expo", "TypeScript", "NestJS"],
      technologies: ["React Native", "Expo Router", "TypeScript", "NativeWind", "TanStack Query", "Zustand"],
    },
  ],
  architecture: {
    clients: [
      { category: "Web", label: "Web" },
      { category: "Mobile", label: "iOS" },
    ],
    gateway: "API Gateway",
    service: "NestJS microservices",
    modules: ["Identity", "Learning", "Submission", "Judge", "Community"],
  },
};
