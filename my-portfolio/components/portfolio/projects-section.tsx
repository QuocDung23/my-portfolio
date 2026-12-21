"use client";

import {
  IconArrowLeft,
  IconArrowRight,
  IconWindowMaximize,
  IconPlayerPauseFilled,
  IconPlayerPlayFilled,
} from "@tabler/icons-react";
import { motion, useInView, type Variants } from "motion/react";
import { useReducedMotion, useReveal } from "./use-reveal";
import ProjectWindow, { type ProjectSelection } from "./project-detail/project-window";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  CATEGORIES,
  PROJECTS,
  type Category,
  type Language,
  type Project,
} from "@/lib/constants";

function ProjectPreview({
  project,
  english,
  visible,
}: {
  project: Project;
  english: boolean;
  visible: boolean;
}) {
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

  const action = english
    ? playing
      ? "Pause"
      : "Play"
    : playing
      ? "Tạm dừng"
      : "Phát";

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
        aria-label={`${action} demo ${project.name} ${project.category}`}
      >
        <PlaybackIcon size={16} aria-hidden="true" />
      </button>
    </div>
  );
}

const dealEase = [0.18, 0.82, 0.24, 1] as const;

const previewVariants: Variants = {
  out: { opacity: 0, transition: { duration: 0.1 } },
  dealt: {
    opacity: 1,
    y: [14, 0],
    transition: { duration: 0.36, ease: dealEase },
  },
};

const cardVariants: Variants = {
  out: {
    opacity: 0,
    x: "-4%",
    scale: 0.96,
    transition: { duration: 0.15, ease: "easeIn" },
  },
  dealt: (index: number) => ({
    opacity: [0, 1],
    x: ["32%", "0%"],
    scale: [0.9, 1],
    transition: {
      delay: index * 0.11,
      delayChildren: index * 0.11 + 0.1,
      duration: 0.58,
      ease: dealEase,
      opacity: { duration: 0.24, delay: index * 0.11 },
    },
  }),
};

type ProjectsSectionProps = {
  language: Language;
};

/** Filterable horizontal project showcase with video previews and rail controls. */
export default function ProjectsSection({ language }: ProjectsSectionProps) {
  const reveal = useReveal();
  const [displayed, setDisplayed] = useState<Category>("all");
  const [pending, setPending] = useState<Category | null>(null);
  const category = pending ?? displayed;
  const reduced = useReducedMotion();
  const projectRail = useRef<HTMLDivElement>(null);
  const inView = useInView(projectRail);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const [detail, setDetail] = useState<ProjectSelection | null>(null);
  const english = language === "en";
  const visibleProjects = PROJECTS.filter(
    (project) => displayed === "all" || project.category === displayed,
  );

  useLayoutEffect(() => {
    if (!pending)
      projectRail.current?.scrollTo({ left: 0, behavior: "instant" });
  }, [pending, displayed]);

  function scrollProjects(forward: boolean) {
    const rail = projectRail.current;
    if (!rail) return;
    const [first, second] = rail.querySelectorAll(".project-slot:not([inert])");
    if (!(first instanceof HTMLElement) || !(second instanceof HTMLElement))
      return;
    const step = second.offsetLeft - first.offsetLeft;
    rail.scrollBy({ left: forward ? step : -step });
  }

  return (
    <section
      className="projects section"
      id="taskmgr"
      aria-labelledby="projects-title"
    >
      <motion.div
        {...reveal({ y: 16 })}
        className="project-heading section-heading"
      >
        <div>
          <h2 id="projects-title">
            {english ? "Featured projects" : "Dự án nổi bật"}
          </h2>
          <p>
            {english
              ? "What I’ve built, from the interface to the server."
              : "Một số sản phẩm mình đã xây dựng từ giao diện đến máy chủ."}
          </p>
        </div>
        <div
          className="project-filters"
          role="group"
          aria-label={english ? "Filter projects" : "Lọc dự án"}
        >
          {CATEGORIES.map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={category === item}
              onClick={() => {
                if (reduced || !inView) {
                  setPending(null);
                  setDisplayed(item);
                } else {
                  setPending(item);
                }
              }}
            >
              {category === item && (
                <motion.span
                  className="project-filter-highlight"
                  layoutId={reduced ? undefined : "project-filter"}
                  transition={{ duration: 0.24, ease: "easeOut" }}
                  aria-hidden="true"
                />
              )}
              {item === "all" ? (english ? "All" : "Tất cả") : item}
            </button>
          ))}
        </div>
      </motion.div>
      <div aria-live="polite">
        <motion.div
          className="project-grid"
          id="project-rail"
          initial="out"
          animate={pending || !inView ? "out" : "dealt"}
          onAnimationComplete={(state) => {
            if (state === "out" && pending) {
              setDisplayed(pending);
              setPending(null);
            }
          }}
          ref={projectRail}
          data-category={displayed}
          data-at-start={atStart}
          data-at-end={atEnd}
          onScroll={({ currentTarget }) => {
            const { scrollLeft, scrollWidth, clientWidth } = currentTarget;
            setAtStart(scrollLeft <= 2);
            setAtEnd(scrollLeft >= scrollWidth - clientWidth - 2);
          }}
        >
          {PROJECTS.map((project) => {
            const index = visibleProjects.indexOf(project);
            return (
              <div
                className="project-slot"
                key={project.id}
                inert={index < 0}
                style={{ gridColumn: Math.max(1, index + 1) }}
              >
                <motion.article
                  data-reveal=""
                  variants={reduced || index < 0 ? undefined : cardVariants}
                  custom={visibleProjects.length - 1 - index}
                  className="project-card"
                  id={project.id}
                  data-category={project.category}
                >
                  <div className="project-card-header">
                    <span className="project-mark" aria-hidden="true">
                      {project.mark}
                    </span>
                    <div>
                      <span className="project-kind">{project.category}</span>
                      <h3>{project.name}</h3>
                    </div>
                    <button
                      type="button"
                      className="project-arrow"
                      aria-haspopup="dialog"
                      aria-label={`${english ? "View details" : "Xem chi tiết"} ${project.name} ${project.category}`}
                      onClick={(event) => setDetail({
                        trigger: event.currentTarget,
                        detail: project.detail,
                        platform: project,
                      })}
                    >
                      <IconWindowMaximize size={19} aria-hidden="true" />
                    </button>
                  </div>
                  <p>{project[language]}</p>
                  <ul className="project-stack">
                    {project.stack.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                  <ProjectPreview
                    project={project}
                    english={english}
                    visible={index >= 0}
                  />
                </motion.article>
              </div>
            );
          })}
          {visibleProjects.length === 0 && (
            <p className="project-empty">
              {english ? "No mobile projects yet." : "Chưa có dự án mobile."}
            </p>
          )}
        </motion.div>
      </div>
      {visibleProjects.length > 1 && (
        <div
          className="project-controls"
          data-category={displayed}
          role="group"
          aria-label={english ? "Browse projects" : "Duyệt dự án"}
        >
          <button
            type="button"
            aria-controls="project-rail"
            aria-label={english ? "Previous project" : "Dự án trước"}
            aria-disabled={atStart}
            onClick={() => {
              if (!atStart) scrollProjects(false);
            }}
          >
            <IconArrowLeft size={22} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-controls="project-rail"
            aria-label={english ? "Next project" : "Dự án tiếp theo"}
            aria-disabled={atEnd}
            onClick={() => {
              if (!atEnd) scrollProjects(true);
            }}
          >
            <IconArrowRight size={22} aria-hidden="true" />
          </button>
        </div>
      )}
      {detail && (
        <ProjectWindow selection={detail} language={language} onDismiss={() => setDetail(null)} />
      )}
    </section>
  );
}
