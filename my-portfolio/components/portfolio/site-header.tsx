"use client";

import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import { NAVIGATION } from "@/lib/constants";
import { useReducedMotion } from "./use-reveal";
import { navIndicatorTransition } from "./animations";

type SiteHeaderProps = {
  onOpenCv: React.MouseEventHandler<HTMLButtonElement>;
};

/** Top navigation bar with brand mark, section links, and VI/EN switcher. */
export default function SiteHeader({ onOpenCv }: SiteHeaderProps) {
  const { t, i18n } = useTranslation();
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
        <Image src="/quoc-dung.webp" alt="" width={36} height={36} unoptimized />
        Quoc Dung
      </a>
      <nav className="site-nav" aria-label={t("nav.main")}>
        {NAVIGATION.map((item) => (
          <a key={item.id} href={`#${item.id}`} aria-current={active === item.id ? "location" : undefined}>
            {t(`nav.${item.id}`)}
            {active === item.id && (
              <motion.span
                className="nav-indicator"
                layoutId={reduced ? undefined : "current-section"}
                transition={navIndicatorTransition}
              />
            )}
          </a>
        ))}
        <button type="button" className="nav-cv" aria-haspopup="dialog" onClick={onOpenCv}>
          {t("cv.title")}
        </button>
      </nav>
      <div className="language-switch" role="group" aria-label={t("nav.language")}>
        <button type="button" lang="vi" aria-label="VI (Tiếng Việt)" aria-pressed={i18n.language === "vi"} onClick={() => i18n.changeLanguage("vi")}>
          VI
        </button>
        <button type="button" lang="en" aria-label="EN (English)" aria-pressed={i18n.language === "en"} onClick={() => i18n.changeLanguage("en")}>
          EN
        </button>
      </div>
    </header>
  );
}
