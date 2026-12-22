import type en from "../locales/en";
import type { Category } from "../constants";

export type ProjectPlatform = {
  id: keyof typeof en.work;
  category: Exclude<Category, "all">;
  video: string;
  liveUrl?: string;
  stack: string[];
  technologies: string[];
};

export type ProjectDetail = {
  id: keyof typeof en.architecture;
  name: string;
  ownership: "team" | "personal";
  mark: string;
  platforms: [ProjectPlatform, ...ProjectPlatform[]];
  repositories?: Record<string, string>;
  backend?: string[];
  architecture?: {
    clients: { category: ProjectPlatform["category"]; label: string }[];
    gateway: string;
    service: string;
    modules: string[];
  };
};
