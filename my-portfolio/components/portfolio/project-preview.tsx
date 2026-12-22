"use client";

import { useTranslation } from "react-i18next";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { IconPlayerPauseFilled, IconPlayerPlayFilled } from "@tabler/icons-react";
import type { Project } from "@/lib/constants";
import { previewVariants } from "./animations";
import { useReducedMotion } from "./use-reveal";

export default function ProjectPreview({
  project,
  visible,
}: {
  project: Project;
  visible: boolean;
}) {
  const { t } = useTranslation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!visible) {
      video?.pause();
    } else if (video && !reduced) {
      void video.play().catch(() => {});
    }
  }, [visible, reduced]);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }

  const action = playing ? t("projects.pause") : t("projects.play");

  const PlaybackIcon = playing ? IconPlayerPauseFilled : IconPlayerPlayFilled;

  return (
    <div className="project-preview">
      <motion.video
        data-reveal=""
        variants={visible && !reduced ? previewVariants : undefined}
        ref={videoRef}
        src={project.video}
        aria-hidden="true"
        muted
        loop
        playsInline
        disablePictureInPicture
        disableRemotePlayback
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button
        type="button"
        data-playing={playing}
        onClick={togglePlayback}
        aria-label={`${action} demo ${project.name} ${t(`platform.${project.category}`)}`}
      >
        <PlaybackIcon size={16} aria-hidden="true" />
      </button>
    </div>
  );
}
