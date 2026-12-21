"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { NAVIGATION, type Language } from "@/lib/constants";
import { useReducedMotion } from "./use-reveal";

type SiteHeaderProps = {
  language: Language;
  onLanguageChange: (language: Language) => void;
};

/** Top navigation bar with brand mark, section links, and VI/EN switcher. */
export default function SiteHeader({ language, onLanguageChange }: SiteHeaderProps) {
  const english = language === "en";
  const reduced = useReducedMotion();
  const [active, setActive] = useState<string>();

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>(".portfolio .section[id]");
    let observer: IntersectionObserver;

    function observeSections() {
      observer?.disconnect();
      // Track the last section entering the upper part of the viewport.
      const visible = new Set<string>();
      const boundary = Math.max(150, Math.round(window.innerHeight * 0.4));
      observer = new IntersectionObserver((entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) visible.add(target.id);
          else visible.delete(target.id);
        }
        setActive(NAVIGATION.findLast(({ id }) => visible.has(id))?.id);
      }, { rootMargin: `0px 0px ${boundary - window.innerHeight}px 0px` });
      sections.forEach((section) => observer.observe(section));
    }

    observeSections();
    window.addEventListener("resize", observeSections);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", observeSections);
    };
  }, []);

  return (
    <header className="site-header">
      <a className="brand" href="#intro">
        <span aria-hidden="true" /> Quoc Dung
      </a>
      <nav className="site-nav" aria-label={english ? "Main navigation" : "Điều hướng chính"}>
        {NAVIGATION.map((item) => (
          <a key={item.id} href={`#${item.id}`} aria-current={active === item.id ? "location" : undefined}>
            {item[language]}
            {active === item.id && (
              <motion.span
                className="nav-indicator"
                layoutId={reduced ? undefined : "current-section"}
                transition={{ type: "spring", stiffness: 420, damping: 36 }}
              />
            )}
          </a>
        ))}
      </nav>
      <div className="language-switch" role="group" aria-label={english ? "Language" : "Ngôn ngữ"}>
        <button type="button" lang="vi" aria-label="VI (Tiếng Việt)" aria-pressed={!english} onClick={() => onLanguageChange("vi")}>
          VI
        </button>
        <button type="button" lang="en" aria-label="EN (English)" aria-pressed={english} onClick={() => onLanguageChange("en")}>
          EN
        </button>
      </div>
    </header>
  );
}
