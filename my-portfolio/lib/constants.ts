import { bkpractice } from "./project-details/bkpractice";
import { taskManager } from "./project-details/task-manager";
import { song } from "./project-details/song";

export const NAVIGATION = [
  { id: "taskmgr" },
  { id: "tech" },
  { id: "journey" },
  { id: "contact" },
] as const;

export const HERO_TECHS = [
  "TypeScript",
  "React Native",
  "NestJS",
  "React",
  "Git",
] as const;

export const CATEGORIES = ["all", "Web", "Mobile"] as const;

export type Category = (typeof CATEGORIES)[number];

export const PROJECTS = [bkpractice, taskManager, song].flatMap((detail) =>
  detail.platforms.map((platform) => ({
    ...platform,
    name: detail.name,
    mark: detail.mark,
    detail,
  })),
);

export type Project = (typeof PROJECTS)[number];

export const SKILLS = [
  {
    name: "Frontend",
    dock: "FE",
    color: "#7dd3fc",
    items: ["React", "Next.js", "React Native", "HTML / CSS", "Tailwind"],
  },
  {
    name: "Backend",
    dock: "BE",
    color: "#f2d072",
    items: ["Express", "NestJS", "Prisma ORM", "Swagger"],
  },
  {
    name: "Database",
    dock: "DB",
    color: "#6ee7b7",
    items: ["PostgreSQL", "MySQL", "MongoDB"],
  },
  {
    name: "Tools",
    dock: "{ }",
    color: "#c4b5fd",
    items: ["Git", "Docker", "Postman"],
  },
] as const;

export const TIMELINE = [
  {
    date: "2026",
    id: "internship",
  },
  {
    date: "2022-2027",
    id: "education",
  },
] as const;

const EMAIL = "nquocdung2302@gmail.com";

export const CONTACTS = [
  {
    name: "Gmail",
    label: EMAIL,
    href: `mailto:${EMAIL}`,
    position: "mail",
  },
  {
    name: "LinkedIn",
    label: "Dũng Nguyễn",
    href: "https://www.linkedin.com/in/d%C5%A9ng-nguy%E1%BB%85n-086a9b38a/",
    position: "linkedin",
  },
  {
    name: "GitHub",
    label: "@QuocDung23",
    href: "https://github.com/QuocDung23",
    position: "github",
  },
  {
    name: "Facebook",
    label: "@dungproqt232",
    href: "https://www.facebook.com/dungproqt232/",
    position: "facebook",
  },
] as const;
