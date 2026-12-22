"use client";

import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import { useReveal } from "./use-reveal";
import { IconBrowser, IconServer, IconDatabase, IconTools, IconList, IconLayoutGrid, IconFolderFilled } from "@tabler/icons-react";
import { SiReact, SiNextdotjs, SiHtml5, SiCss, SiTailwindcss, SiExpress, SiNestjs, SiPrisma, SiSwagger, SiPostgresql, SiMysql, SiMongodb, SiGit, SiDocker, SiPostman, SiCursor, SiTypescript } from "react-icons/si";
import { useState } from "react";
import { SKILLS } from "@/lib/constants";

const groupIcons = {
  Frontend: IconBrowser,
  Backend: IconServer,
  Database: IconDatabase,
  Tools: IconTools,
};

const technologyIcons = {
  React: <SiReact color="#61dafb" />,
  "Next.js": <SiNextdotjs />,
  "React Native": <SiReact color="#61dafb" />,
  "HTML / CSS": <><SiHtml5 color="#e34f26" /><SiCss color="#8c9eff" /></>,
  Tailwind: <SiTailwindcss color="#38bdf8" />,
  Express: <SiExpress />,
  NestJS: <SiNestjs color="#f04468" />,
  "Prisma ORM": <SiPrisma />,
  Swagger: <SiSwagger color="#85ea2d" />,
  PostgreSQL: <SiPostgresql color="#81b4dd" />,
  MySQL: <SiMysql color="#e9aa52" />,
  MongoDB: <SiMongodb color="#47d16c" />,
  Git: <SiGit color="#f05032" />,
  Docker: <SiDocker color="#2496ed" />,
  Postman: <SiPostman color="#ff6c37" />,
  Cursor: <SiCursor />,
};

export default function SkillsSection() {
  const { t } = useTranslation();
  const reveal = useReveal();
  const [skill, setSkill] = useState(0);
  const [gridView, setGridView] = useState(false);
  const [activeItem, setActiveItem] = useState(0);
  const selectedSkill = SKILLS[skill];
  const folderLabel = t("nav.tech");
  const groupsLabel = t("skills.foldersLabel");

  function openFolder(index: number) {
    setSkill(index);
    setActiveItem(0);
  }

  return (
    <section className="skills section" id="tech" aria-labelledby="skills-title">
      <motion.h2 {...reveal()} className="section-heading" id="skills-title">{t("skills.title")}</motion.h2>
      <motion.div {...reveal({ delay: 0.1, y: 18, scale: 0.97 })} className="skills-device">
        <div className="skills-screen">
          <div className="skills-menubar">
            <IconFolderFilled size={18} color="#a4d7f4" aria-hidden="true" />
            <span>{folderLabel}</span>
            <span className="skills-language">
              <SiTypescript color="#60a5fa" size={15} aria-hidden="true" />
              {t("skills.language")}
            </span>
          </div>
          <div className="finder">
            <div className="finder-title">
              <span className="finder-lights" aria-hidden="true"><i /><i /><i /></span>
              <strong className="finder-window-name">{t(`skills.groups.${selectedSkill.name}`)}</strong>
              <div className="finder-view" role="group" aria-label={t("skills.viewMode")}>
                <button type="button" aria-label={t("skills.list")} aria-controls="skill-items" aria-pressed={!gridView} onClick={() => setGridView(false)}><IconList size={17} stroke={1.7} aria-hidden="true" /></button>
                <button type="button" aria-label={t("skills.grid")} aria-controls="skill-items" aria-pressed={gridView} onClick={() => setGridView(true)}><IconLayoutGrid size={17} stroke={1.7} aria-hidden="true" /></button>
              </div>
            </div>
            <div className="finder-body">
              <div className="finder-sidebar" role="group" aria-label={groupsLabel}>
                <p className="finder-label">{t("skills.folders")}</p>
                {SKILLS.map((group, index) => {
                  const GroupIcon = groupIcons[group.name];
                  return (
                    <button type="button" key={group.name} aria-controls="skill-items" aria-pressed={index === skill} onClick={() => openFolder(index)}>
                    <span className="finder-folder-mark" style={{ color: group.color }} aria-hidden="true"><GroupIcon size={17} stroke={1.7} /></span>
                    <span>{t(`skills.groups.${group.name}`)}</span>
                    <span className="finder-count">{group.items.length}</span>
                    </button>
                  );
                })}
              </div>
              <div className="finder-content" id="skill-items" aria-live="polite" data-view={gridView ? "grid" : "list"}>
                <p className="finder-label">{t("skills.technology")}</p>
                <ul>
                  {selectedSkill.items.map((item, index) => (
                    <li key={item}>
                      <button type="button" aria-pressed={index === activeItem} onClick={() => setActiveItem(index)}>
                        <span className="skill-item-icon" aria-hidden="true">
                          {technologyIcons[item]}
                        </span>
                        {item}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="finder-footer" aria-live="polite">
              <strong>{selectedSkill.items[activeItem]}</strong>
              <span>{selectedSkill.items.length} {t("skills.technologies")}</span>
            </p>
          </div>
          <motion.div {...reveal({ delay: 0.12, y: 14, scale: 0.86 })} className="skill-dock" role="group" aria-label={t("skills.shortcuts")}>
            {SKILLS.map((group, index) => {
              const GroupIcon = groupIcons[group.name];
              return (
              <button type="button" key={group.name} aria-controls="skill-items" aria-pressed={index === skill} onClick={() => openFolder(index)}>
                <GroupIcon size={22} stroke={1.7} color={group.color} aria-hidden="true" />
                {t(`skills.groups.${group.name}`)}
              </button>
              );
            })}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
