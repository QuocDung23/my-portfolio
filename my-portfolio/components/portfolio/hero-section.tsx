"use client";

import { useTranslation } from "react-i18next";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { useReveal } from "./use-reveal";
import { IconCode, IconGitBranch, IconBulb } from "@tabler/icons-react";
import Image from "next/image";
import { HERO_TECHS } from "@/lib/constants";

function TypedGreeting({ greeting }: { greeting: string }) {
  const heading = useRef<HTMLHeadingElement>(null);
  const typing = useInView(heading);
  const pause = greeting.indexOf(",");

  return (
    <h1 ref={heading} aria-label={greeting} data-typing={typing}>
      {greeting.split("").map((letter, index) => (
        <span
          key={index}
          data-pause={index === pause}
          aria-hidden="true"
          style={{ animationDelay: `${index * 70 + (pause >= 0 && index > pause ? 180 : 0)}ms` }}
        >
          {letter}
        </span>
      ))}
    </h1>
  );
}

/** Opening hero section with introduction, CTAs, and favorite tech icons. */
export default function HeroSection() {
  const { t } = useTranslation();
  const reveal = useReveal();
  const greeting = t("hero.greeting");
  return (
    <section className="hero" id="intro">
      <TypedGreeting key={greeting} greeting={greeting} />
      <motion.p
        {...reveal({ delay: 0.05, y: 16 })}
        className="hero-role"
      >
        {t("hero.role")}
      </motion.p>
      <ul className="hero-values">
        {[
          { label: t("hero.code"), Icon: IconCode },
          { label: t("hero.logic"), Icon: IconGitBranch },
          { label: t("hero.solutions"), Icon: IconBulb },
        ].map(({ label, Icon }, index) => (
          <motion.li
            {...reveal({ delay: 0.08 + index * 0.06, y: 16, scale: 0.9 })}
            key={index}
          >
            <span key="icon" aria-hidden="true">
              <Icon size={20} stroke={1.8} />
            </span>
            {label}
          </motion.li>
        ))}
      </ul>
      <motion.p
        {...reveal({ delay: 0.12 })}
        className="hero-lead"
      >
        {t("hero.lead")}
      </motion.p>
      <motion.p
        {...reveal({ delay: 0.14 })}
        className="hero-stack-label"
      >
        {t("hero.stack")}
      </motion.p>
      <motion.ul
        {...reveal({ delay: 0.18, y: 18, scale: 0.9 })}
        className="hero-stack"
        aria-label={t("hero.tools")}
      >
        {HERO_TECHS.map((name) => (
          <li key={name} title={name}>
            <Image
              src={`/tech/${name.toLowerCase().replace(/[^a-z0-9]/g, "")}.svg`}
              alt={name}
              width={30}
              height={30}
            />
          </li>
        ))}
      </motion.ul>
      <motion.div {...reveal({ delay: 0.24, y: 16 })} className="hero-actions">
        <a className="button button-primary" href="#taskmgr">
          {t("hero.viewProjects")}
        </a>
        <a className="button" href="#contact">
          {t("nav.contact")}
        </a>
      </motion.div>
    </section>
  );
}
