import contact from "./contact.json";
import cv from "./cv.json";
import hero from "./hero.json";
import journey from "./journey.json";
import meta from "./meta.json";
import nav from "./nav.json";
import platform from "./platform.json";
import projects from "./projects.json";
import skills from "./skills.json";
import window from "./window.json";
import bkpractice from "./projects/bkpractice.json";
import song from "./projects/song.json";
import taskManager from "./projects/task-manager.json";

const translations = {
  contact,
  cv,
  hero,
  journey,
  meta,
  nav,
  platform,
  projects,
  skills,
  window,
  work: {
    ...bkpractice.platforms,
    ...song.platforms,
    ...taskManager.platforms,
  },
  architecture: {
    bkpractice: bkpractice.architecture,
    song: song.architecture,
    "task-manager": taskManager.architecture,
  },
};

export default translations;
