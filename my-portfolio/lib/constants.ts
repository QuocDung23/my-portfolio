export type Language = "vi" | "en";

export const NAVIGATION = [
  { id: "taskmgr", vi: "Dự án", en: "Projects" },
  { id: "tech", vi: "Kỹ năng", en: "Skills" },
  { id: "journey", vi: "Hành trình", en: "Journey" },
  { id: "contact", vi: "Liên hệ", en: "Contact" },
] as const;

export const HERO_TECHS = ["React", "TypeScript", "Next.js", "Express", "Git"] as const;

export const CATEGORIES = ["all", "Web App", "Mobile"] as const;

export type Category = (typeof CATEGORIES)[number];

export const PROJECTS = [
  {
    name: "Task Manager",
    category: "Web App",
    id: "task-manager",
    video: "/demos/task-manager-smooth.mp4",
    mark: "✓",
    vi: "Ứng dụng quản lý dự án nhóm với bảng Kanban, kéo thả công việc và phân công thành viên.",
    en: "A team project manager with a Kanban board, drag-and-drop tasks and member assignments.",
    stack: ["React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://task-manager-tau-tawny.vercel.app/",
  },
  {
    name: "BKPractice",
    id: "bkpractice",
    category: "Mobile",
    video: "/demos/bkpractice-demo.mp4",
    mark: "BK",
    vi: "Nền tảng học lập trình trên web và mobile với bài tập chấm tự động, quiz và theo dõi tiến độ.",
    en: "A web and mobile platform for learning programming with automated judging, quizzes, and progress tracking.",
    stack: ["React Native", "Expo", "TypeScript", "NestJS"],
    liveUrl: "https://bkpractice.duckdns.org/",
  },
] as const;

export type Project = (typeof PROJECTS)[number];

export const SKILLS = [
  { name: "Frontend", dock: "FE", color: "#7dd3fc", items: ["React", "Next.js", "TypeScript", "HTML / CSS", "Vue", "Tailwind CSS", "Zustand"] },
  { name: "Backend", dock: "BE", color: "#f2d072", items: ["Express", "TypeScript", "Prisma ORM", "Swagger"] },
  { name: "Database", dock: "DB", color: "#6ee7b7", items: ["PostgreSQL", "MySQL", "MongoDB"] },
  { name: "Tools", dock: "{ }", color: "#c4b5fd", items: ["Git", "Docker", "Postman", "Cursor"] },
] as const;

export const TIMELINE = [
  { date: "2026", label: "Intern", role: "Software Engineering Intern", organization: "STI Technology Solutions JSC" },
  { date: "2022-2027", label: "Study", role: "Software Engineering Student", organization: "The University of Danang, University of Science and Technology" },
] as const;

const EMAIL = "nquocdung2302@gmail.com";

export const CONTACTS = [
  { name: "Gmail", mark: "M", label: EMAIL, href: `mailto:${EMAIL}`, position: "mail" },
  { name: "GitHub", mark: "GH", label: "github.com/QuocDung23", href: "https://github.com/QuocDung23", position: "github" },
  { name: "Facebook", mark: "f", label: "facebook.com/dungproqt232", href: "https://www.facebook.com/dungproqt232/", position: "facebook" },
] as const;

export const KEY_ROWS = [
  { start: 1, keys: ["esc", "1", "2", "3", "4", "5"] },
  { start: 7, keys: ["tab", "Q", "W"] },
  { start: 16, keys: ["E", "R", "T", "S", "D", "F"] },
] as const;
