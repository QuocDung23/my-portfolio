"use client";

import { useRef, useState } from "react";
import { IconDeviceDesktop, IconDeviceMobile } from "@tabler/icons-react";
import type { Language } from "@/lib/constants";
import type { ProjectDetail, ProjectPlatform } from "@/lib/project-details/types";
import { useReducedMotion } from "../use-reveal";
import MacWindow from "../mac-window";
import ProjectContent from "./project-content";

export type ProjectSelection = {
  trigger: HTMLButtonElement;
  detail: ProjectDetail;
  platform: ProjectPlatform;
};

export default function ProjectWindow({
  selection: { trigger, detail, platform },
  language,
  onDismiss,
}: {
  selection: ProjectSelection;
  language: Language;
  onDismiss: () => void;
}) {
  const [selected, setSelected] = useState(platform);
  const reduced = useReducedMotion();
  const en = language === "en";
  const body = useRef<HTMLDivElement>(null);

  return (
    <MacWindow
      trigger={trigger}
      titleId="pd-title"
      english={en}
      onDismiss={onDismiss}
      toolbar={detail.platforms.length > 1 && (
        <div className="pd-switch" role="group" aria-label={en ? "Platform" : "Nền tảng"}>
          {detail.platforms.map((item) => {
            const Icon = item.category === "Mobile" ? IconDeviceMobile : IconDeviceDesktop;
            return (
              <button
                key={item.id}
                aria-pressed={selected.id === item.id}
                onClick={() => {
                  if (selected.id === item.id) return;
                  setSelected(item);
                  body.current?.scrollTo(0, 0);
                }}
              >
                <Icon size={17} /> {item.category}
              </button>
            );
          })}
        </div>
      )}
    >
      <div
        className="pd-body"
        ref={body}
        tabIndex={0}
        role="region"
        aria-label={en ? "Project details" : "Chi tiết dự án"}
      >
        <ProjectContent detail={detail} platform={selected} language={language} reduced={reduced} />
      </div>
    </MacWindow>
  );
}
