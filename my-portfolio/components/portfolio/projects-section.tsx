"use client";

import { useEffect, useRef, useState } from "react";
import { CATEGORIES, PROJECTS, type Category, type Language, type Project } from "@/lib/constants";

function ProjectPreview({ project, english }: { project: Project; english: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (video && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      void video.play().catch(() => {});
    }
  }, []);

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
    ? (playing ? "Pause" : "Play")
    : (playing ? "Tạm dừng" : "Phát");

  return (
    <div className="project-preview">
      <button type="button" onClick={togglePlayback} aria-label={`${action} demo ${project.name}`}>
        <video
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
      </button>
    </div>
  );
}

type ProjectsSectionProps = {
  language: Language;
};

/** Filterable horizontal project showcase with video previews and rail controls. */
export default function ProjectsSection({ language }: ProjectsSectionProps) {
  const [category, setCategory] = useState<Category>("all");
  const projectRail = useRef<HTMLDivElement>(null);
  const [atEnd, setAtEnd] = useState(false);
  const english = language === "en";
  const visibleProjects = PROJECTS.filter((project) => category === "all" || project.category === category);

  function scrollProjects(forward: boolean) {
    const rail = projectRail.current;
    if (rail) rail.scrollTo({ left: forward ? rail.scrollWidth - rail.clientWidth : 0 });
  }

  return (
    <section className="projects section" id="taskmgr" aria-labelledby="projects-title">
      <div className="project-heading section-heading">
        <div>
          <h2 id="projects-title">{english ? "Featured projects" : "Dự án nổi bật"}</h2>
          <p>{english ? "What I’ve built, from the interface to the server." : "Một số sản phẩm mình đã xây dựng từ giao diện đến máy chủ."}</p>
        </div>
        <div className="project-filters" role="group" aria-label={english ? "Filter projects" : "Lọc dự án"}>
          {CATEGORIES.map((item) => (
            <button
              type="button"
              key={item}
              aria-pressed={category === item}
              onClick={() => {
                if (category !== item) {
                  setCategory(item);
                  setAtEnd(false);
                }
              }}
            >
              {item === "all" ? (english ? "All" : "Tất cả") : item}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite">
        <div
          className="project-grid"
          id="project-rail"
          key={category}
          ref={projectRail}
          data-multiple={visibleProjects.length > 1}
          onScroll={({ currentTarget }) => {
            const { scrollLeft, scrollWidth, clientWidth } = currentTarget;
            setAtEnd(scrollLeft > (scrollWidth - clientWidth) / 2);
          }}
        >
          {visibleProjects.map((project) => (
            <article className="project-card" key={project.name} id={project.id}>
              <div className="project-card-header">
                <span className="project-mark" aria-hidden="true">{project.mark}</span>
                <div>
                  <span className="project-kind">{project.category}</span>
                  <h3>{project.name}</h3>
                </div>
                <a className="project-arrow" href={project.liveUrl} aria-label={english ? `Open ${project.name}` : `Mở ${project.name}`}>↗</a>
              </div>
              <p>{project[language]}</p>
              <ul className="project-stack">
                {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
              <ProjectPreview project={project} english={english} />
            </article>
          ))}
          {visibleProjects.length === 0 && (
            <p className="project-empty">{english ? "No mobile projects yet." : "Chưa có dự án mobile."}</p>
          )}
        </div>
      </div>
      {visibleProjects.length > 1 && (
        <div className="project-controls" role="group" aria-label={english ? "Browse projects" : "Duyệt dự án"}>
          <button type="button" aria-controls="project-rail" aria-label={english ? "Previous project" : "Dự án trước"} aria-disabled={!atEnd} onClick={() => { if (atEnd) scrollProjects(false); }}>‹</button>
          <button type="button" aria-controls="project-rail" aria-label={english ? "Next project" : "Dự án tiếp theo"} aria-disabled={atEnd} onClick={() => { if (!atEnd) scrollProjects(true); }}>›</button>
        </div>
      )}
    </section>
  );
}
