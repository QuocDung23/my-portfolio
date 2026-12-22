"use client";

import { useTranslation } from "react-i18next";
import { IconArrowLeft, IconArrowRight, IconWindowMaximize } from "@tabler/icons-react";
import { motion, useInView } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import { CATEGORIES, PROJECTS, type Category } from "@/lib/constants";
import { cardVariants, filterHighlightTransition } from "./animations";
import ProjectPreview from "./project-preview";
import ProjectWindow, { type ProjectSelection } from "./project-detail/project-window";
import { useReducedMotion, useReveal } from "./use-reveal";

/** Filterable horizontal project showcase with video previews and rail controls. */
export default function ProjectsSection() {
  const { t } = useTranslation();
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
            {t("projects.title")}
          </h2>
          <p>
            {t("projects.intro")}
          </p>
        </div>
        <div
          className="project-filters"
          role="group"
          aria-label={t("projects.filter")}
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
                  transition={filterHighlightTransition}
                  aria-hidden="true"
                />
              )}
              {item === "all" ? t("projects.all") : t(`platform.${item}`)}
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
                      <span className="project-kind">{t(`platform.${project.category}`)}</span>
                      <h3>{project.name}</h3>
                    </div>
                    <button
                      type="button"
                      className="project-arrow"
                      aria-haspopup="dialog"
                      aria-label={`${t("projects.view")} ${project.name} ${t(`platform.${project.category}`)}`}
                      onClick={(event) => setDetail({
                        trigger: event.currentTarget,
                        detail: project.detail,
                        platform: project,
                      })}
                    >
                      <IconWindowMaximize size={19} aria-hidden="true" />
                    </button>
                  </div>
                  <p>{t(`work.${project.id}.summary`)}</p>
                  <ul className="project-stack">
                    {project.stack.map((technology) => (
                      <li key={technology}>{technology}</li>
                    ))}
                  </ul>
                  <ProjectPreview
                    project={project}
                    visible={index >= 0}
                  />
                </motion.article>
              </div>
            );
          })}
          {visibleProjects.length === 0 && (
            <p className="project-empty">
              {t("projects.empty")}
            </p>
          )}
        </motion.div>
      </div>
      {visibleProjects.length > 1 && (
        <div
          className="project-controls"
          data-category={displayed}
          role="group"
          aria-label={t("projects.browse")}
        >
          <button
            type="button"
            aria-controls="project-rail"
            aria-label={t("projects.previous")}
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
            aria-label={t("projects.next")}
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
        <ProjectWindow selection={detail} onDismiss={() => setDetail(null)} />
      )}
    </section>
  );
}
