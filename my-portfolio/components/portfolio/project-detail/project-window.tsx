"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { IconDeviceDesktop, IconDeviceMobile, IconMaximize, IconMinus, IconX } from "@tabler/icons-react";
import type { Language } from "@/lib/constants";
import type { ProjectDetail, ProjectPlatform } from "@/lib/project-details/types";
import { useReducedMotion } from "../use-reveal";
import { genie } from "./genie";
import ProjectContent from "./project-content";
import "./project-window.css";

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
  const dialog = useRef<HTMLDialogElement>(null);
  const animation = useRef<Animation | null>(null);
  const card = trigger.closest("article") ?? trigger;
  const [selected, setSelected] = useState(platform);
  const [expanded, setExpanded] = useState(false);
  const reduced = useReducedMotion();
  const en = language === "en";
  const body = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const panel = dialog.current!;
    panel.showModal();
    const previews = Array.from(
      document.querySelectorAll<HTMLVideoElement>(".project-preview video"),
    ).filter((video) => !video.paused);
    previews.forEach((video) => video.pause());
    if (!reduced) {
      animation.current = panel.animate(genie(panel, card), {
        duration: 560,
        easing: "ease-in-out",
      });
    }
    return () => {
      animation.current?.cancel();
      panel.close();
      previews.forEach((video) => void video.play().catch(() => {}));
    };
  }, [card, reduced]);

  function dismiss() {
    const panel = dialog.current!;
    if (panel.dataset.closing) return;
    panel.dataset.closing = "true";
    function finish() {
      panel.close();
      trigger.focus({ preventScroll: true });
      if (!reduced)
        card.animate(
          { scale: [1, 1.018, 1] },
          { duration: 270, easing: "ease-out" },
        );
      onDismiss();
    }
    if (reduced) return finish();
    if (animation.current?.playState === "running") {
      animation.current.reverse();
    } else {
      animation.current = panel.animate(genie(panel, card), {
        duration: 450,
        direction: "reverse",
        easing: "ease-in-out",
      });
    }
    animation.current.onfinish = finish;
  }

  return (
    <dialog
      ref={dialog}
      className="pd-window"
      aria-labelledby="pd-title"
      data-expanded={expanded}
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
    >
      <header>
        <div className="pd-lights">
          <button onClick={dismiss} aria-label={en ? "Close" : "Đóng"}>
            <IconX />
          </button>
          <button
            onClick={dismiss}
            aria-label={en ? "Minimize to card" : "Thu về thẻ"}
          >
            <IconMinus />
          </button>
          <button
            onClick={() => setExpanded(!expanded)}
            aria-pressed={expanded}
            aria-label={en ? "Zoom" : "Phóng to"}
          >
            <IconMaximize />
          </button>
        </div>
        {detail.platforms.length > 1 && (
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
      </header>
      <div
        className="pd-body"
        ref={body}
        tabIndex={0}
        role="region"
        aria-label={en ? "Project details" : "Chi tiết dự án"}
      >
        <ProjectContent detail={detail} platform={selected} language={language} reduced={reduced} />
      </div>
    </dialog>
  );
}
