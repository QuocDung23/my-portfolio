"use client";

import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import { useReveal } from "./use-reveal";
import { TIMELINE } from "@/lib/constants";

/** Chronological education and experience timeline section. */
export default function JourneySection() {
  const { t } = useTranslation();
  const reveal = useReveal();
  return (
    <section
      className="journey section"
      id="journey"
      aria-labelledby="journey-title"
    >
      <motion.h2 {...reveal()} className="section-heading" id="journey-title">
        {t("nav.journey")}
      </motion.h2>
      <ol className="timeline">
        {TIMELINE.map((entry, index) => (
          <motion.li
            {...reveal({ delay: index * 0.1, x: -14, y: 8 })}
            key={entry.id}
          >
            <span key="date" className="timeline-date">
              {entry.date}
            </span>
            <article key="details" className="timeline-card">
              <span>{t(`journey.${entry.id}.label`)}</span>
              <h3>{t(`journey.${entry.id}.role`)}</h3>
              <p>{t(`journey.${entry.id}.organization`)}</p>
            </article>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
