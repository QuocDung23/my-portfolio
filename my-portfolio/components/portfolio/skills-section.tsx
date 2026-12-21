"use client";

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

type SkillsSectionProps = {
  english: boolean;
};

export default function SkillsSection({ english }: SkillsSectionProps) {
  const reveal = useReveal();
  const [skill, setSkill] = useState(0);
  const [gridView, setGridView] = useState(false);
  const [activeItem, setActiveItem] = useState(0);
  const selectedSkill = SKILLS[skill];
  const folderLabel = english ? "Skills" : "Kỹ năng";
  const groupsLabel = english ? "Skill folders" : "Thư mục kỹ năng";

  function openFolder(index: number) {
    setSkill(index);
    setActiveItem(0);
  }

  return (
    <section className="skills section" id="tech" aria-labelledby="skills-title">
      <motion.h2 {...reveal()} className="section-heading" id="skills-title">{english ? "Technologies I use" : "Công nghệ mình dùng"}</motion.h2>
      <motion.div {...reveal({ delay: 0.1, y: 18, scale: 0.97 })} className="skills-device">
        <div className="skills-screen">
          <div className="skills-menubar">
            <IconFolderFilled size={18} color="#a4d7f4" aria-hidden="true" />
            <span>{folderLabel}</span>
            <span className="skills-language">
              <SiTypescript color="#60a5fa" size={15} aria-hidden="true" />
              {english ? "Language: TypeScript" : "Ngôn ngữ: TypeScript"}
            </span>
          </div>
          <div className="finder">
            <div className="finder-title">
              <span className="finder-lights" aria-hidden="true"><i /><i /><i /></span>
              <strong className="finder-window-name">{selectedSkill.name}</strong>
              <div className="finder-view" role="group" aria-label={english ? "View mode" : "Chế độ xem"}>
                <button type="button" aria-label={english ? "List view" : "Dạng danh sách"} aria-controls="skill-items" aria-pressed={!gridView} onClick={() => setGridView(false)}><IconList size={17} stroke={1.7} aria-hidden="true" /></button>
                <button type="button" aria-label={english ? "Grid view" : "Dạng lưới"} aria-controls="skill-items" aria-pressed={gridView} onClick={() => setGridView(true)}><IconLayoutGrid size={17} stroke={1.7} aria-hidden="true" /></button>
              </div>
            </div>
            <div className="finder-body">
              <div className="finder-sidebar" role="group" aria-label={groupsLabel}>
                <p className="finder-label">{english ? "Folders" : "Nhóm"}</p>
                {SKILLS.map((group, index) => {
                  const GroupIcon = groupIcons[group.name];
                  return (
                    <button type="button" key={group.name} aria-controls="skill-items" aria-pressed={index === skill} onClick={() => openFolder(index)}>
                    <span className="finder-folder-mark" style={{ color: group.color }} aria-hidden="true"><GroupIcon size={17} stroke={1.7} /></span>
                    <span>{group.name}</span>
                    <span className="finder-count">{group.items.length}</span>
                    </button>
                  );
                })}
              </div>
              <div className="finder-content" id="skill-items" aria-live="polite" data-view={gridView ? "grid" : "list"}>
                <p className="finder-label">{english ? "Technology" : "Công nghệ"}</p>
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
              <span>{selectedSkill.items.length} {english ? "technologies" : "công nghệ"}</span>
            </p>
          </div>
          <motion.div {...reveal({ delay: 0.12, y: 14, scale: 0.86 })} className="skill-dock" role="group" aria-label={english ? "Folder shortcuts" : "Lối tắt thư mục"}>
            {SKILLS.map((group, index) => {
              const GroupIcon = groupIcons[group.name];
              return (
              <button type="button" key={group.name} aria-controls="skill-items" aria-pressed={index === skill} onClick={() => openFolder(index)}>
                <GroupIcon size={22} stroke={1.7} color={group.color} aria-hidden="true" />
                {group.name}
              </button>
              );
            })}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
