"use client";

import { useTranslation } from "react-i18next";
import { useRef, useState } from "react";
import { IconDeviceDesktop, IconDeviceMobile } from "@tabler/icons-react";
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
  onDismiss,
}: {
  selection: ProjectSelection;
  onDismiss: () => void;
}) {
  const { t } = useTranslation();
  const [selected, setSelected] = useState(platform);
  const reduced = useReducedMotion();
  const body = useRef<HTMLDivElement>(null);

  return (
    <MacWindow
      trigger={trigger}
      titleId="pd-title"
      onDismiss={onDismiss}
      toolbar={detail.platforms.length > 1 && (
        <div className="pd-switch" role="group" aria-label={t("projects.platform")}>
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
                <Icon size={17} /> {t(`platform.${item.category}`)}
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
        aria-label={t("projects.details")}
      >
        <ProjectContent detail={detail} platform={selected} reduced={reduced} />
      </div>
    </MacWindow>
  );
}
