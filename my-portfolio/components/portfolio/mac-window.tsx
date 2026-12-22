"use client";

import { useTranslation } from "react-i18next";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { IconMaximize, IconMinus, IconX } from "@tabler/icons-react";
import { useReducedMotion } from "./use-reveal";
import { genie } from "./project-detail/genie";
import "./project-detail/project-window.css";

export default function MacWindow({
  trigger, titleId, toolbar, children, className = "", onDismiss,
}: {
  trigger: HTMLButtonElement;
  titleId: string;
  toolbar: ReactNode;
  children: ReactNode;
  className?: string;
  onDismiss: () => void;
}) {
  const { t } = useTranslation();
  const dialog = useRef<HTMLDialogElement>(null);
  const animation = useRef<Animation | null>(null);
  const card = trigger.closest("article") ?? trigger;
  const [expanded, setExpanded] = useState(false);
  const reduced = useReducedMotion();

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
      className={`pd-window ${className}`}
      aria-labelledby={titleId}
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
          <button onClick={dismiss} aria-label={t("window.close")}>
            <IconX />
          </button>
          <button
            onClick={dismiss}
            aria-label={t("window.minimize")}
          >
            <IconMinus />
          </button>
          <button
            onClick={() => setExpanded(!expanded)}
            aria-pressed={expanded}
            aria-label={t("window.maximize")}
          >
            <IconMaximize />
          </button>
        </div>
        {toolbar}
      </header>
      {children}
    </dialog>
  );
}
