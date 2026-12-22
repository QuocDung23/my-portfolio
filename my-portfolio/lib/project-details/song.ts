import type { ProjectDetail } from "./types";

export const song: ProjectDetail = {
  id: "song",
  name: "Song: Journal & Tasks",
  ownership: "team",
  mark: "S",
  platforms: [
    {
      id: "song-ios",
      category: "Mobile",
      video: "/demos/song-ios.mp4",
      liveUrl: "https://apps.apple.com/app/id6767785630",
      stack: ["React Native", "Expo", "TypeScript", "WatermelonDB"],
      technologies: ["React Native", "Expo Router", "TypeScript", "WatermelonDB", "SQLite"],
    },
  ],
  architecture: {
    clients: [{ category: "Mobile", label: "React Native · iOS" }],
    gateway: "Journal & Quests",
    service: "WatermelonDB",
    modules: ["SQLite on device"],
  },
};
