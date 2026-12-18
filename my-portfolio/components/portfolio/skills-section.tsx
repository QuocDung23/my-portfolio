"use client";

import { useState } from "react";
import { SKILLS } from "@/lib/constants";

type SkillsSectionProps = {
  english: boolean;
};

/** Finder-style interactive technology browser and dock shortcuts. */
export default function SkillsSection({ english }: SkillsSectionProps) {
  const [skill, setSkill] = useState(0);
  const selectedSkill = SKILLS[skill];

  return (
    <section className="skills section" id="tech" aria-labelledby="skills-title">
      <h2 className="section-heading" id="skills-title">{english ? "Technologies I use" : "Công nghệ mình dùng"}</h2>
      <div className="finder">
        <div className="finder-title">
          <span className="window-controls" aria-hidden="true"><i /><i /><i /></span>
          {selectedSkill.name}
        </div>
        <div className="finder-body">
          <div className="finder-sidebar" role="group" aria-label={english ? "Skill groups" : "Nhóm kỹ năng"}>
            <span className="finder-label">{english ? "Groups" : "Nhóm"}</span>
            {SKILLS.map((group, index) => (
              <button type="button" key={group.name} aria-pressed={index === skill} onClick={() => setSkill(index)}>
                <span style={{ backgroundColor: group.color }} aria-hidden="true" />{group.name}
              </button>
            ))}
          </div>
          <div className="finder-content" id="skill-items" aria-live="polite">
            <p className="finder-label">{english ? "Name" : "Tên"}</p>
            <ul>
              {selectedSkill.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
        <p className="finder-footer">{selectedSkill.items.length} {english ? "items" : "mục"} · {selectedSkill.name}</p>
      </div>
      <div className="skill-dock" role="group" aria-label={english ? "Skill shortcuts" : "Phím tắt nhóm kỹ năng"}>
        {SKILLS.map((group, index) => (
          <button type="button" key={group.name} aria-label={group.name} aria-controls="skill-items" aria-pressed={index === skill} onClick={() => setSkill(index)}>
            {group.dock}
          </button>
        ))}
      </div>
    </section>
  );
}
