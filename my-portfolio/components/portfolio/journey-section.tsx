"use client";

import { motion } from "motion/react";
import { useReveal } from "./use-reveal";
import { TIMELINE } from "@/lib/constants";

type JourneySectionProps = {
  english: boolean;
};

/** Chronological education and experience timeline section. */
export default function JourneySection({ english }: JourneySectionProps) {
  const reveal = useReveal();
  return (
    <section
      className="journey section"
      id="journey"
      aria-labelledby="journey-title"
    >
      <motion.h2 {...reveal()} className="section-heading" id="journey-title">
        {english ? "Journey" : "Hành trình"}
      </motion.h2>
      <ol className="timeline" lang="en">
        {TIMELINE.map((entry, index) => (
          <motion.li
            {...reveal({ delay: index * 0.1, x: -14, y: 8 })}
            key={entry.label}
          >
            <span key="date" className="timeline-date">
              {entry.date}
            </span>
            <article key="details" className="timeline-card">
              <span>{entry.label}</span>
              <h3>{entry.role}</h3>
              <p>{entry.organization}</p>
            </article>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
