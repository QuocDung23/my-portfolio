import type { Category, Language } from "../constants";

type Localized<T = string> = Record<Language, T>;

export type ProjectPlatform = Localized & {
  id: string;
  category: Exclude<Category, "all">;
  video: string;
  liveUrl?: string;
  note?: { text: Localized; emailLabel?: Localized };
  stack: string[];
  technologies: string[];
  role: string;
  problem: Localized;
  goal: Localized;
  features: Localized<string[]>;
};

export type ProjectDetail = {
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
    overview: Localized;
    coreTitle?: Localized;
    core: Localized;
  };
};
