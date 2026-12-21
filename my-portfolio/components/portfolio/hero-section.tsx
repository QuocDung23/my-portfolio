"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { useReveal } from "./use-reveal";
import { IconCode, IconGitBranch, IconBulb } from "@tabler/icons-react";
import Image from "next/image";
import { HERO_TECHS } from "@/lib/constants";

type HeroSectionProps = {
  english: boolean;
};

const greeting = "Hi, I am Quoc Dung.";

function TypedGreeting() {
  const heading = useRef<HTMLHeadingElement>(null);
  const typing = useInView(heading);

  return (
    <h1 ref={heading} lang="en" aria-label={greeting} data-typing={typing}>
      {greeting.split("").map((letter, index) => (
        <span
          key={index}
          aria-hidden="true"
          style={{ animationDelay: `${index * 70 + (index > 2 ? 180 : 0)}ms` }}
        >
          {letter}
        </span>
      ))}
    </h1>
  );
}

/** Opening hero section with introduction, CTAs, and favorite tech icons. */
export default function HeroSection({ english }: HeroSectionProps) {
  const reveal = useReveal();
  return (
    <section className="hero" id="intro">
      <TypedGreeting />
      <motion.p
        {...reveal({ delay: 0.05, y: 16 })}
        className="hero-role"
        lang="en"
      >
        Full-stack developer
      </motion.p>
      <ul className="hero-values" lang="en">
        {[
          { label: "Clean Code", Icon: IconCode },
          { label: "Clear Logic", Icon: IconGitBranch },
          { label: "Better Solutions", Icon: IconBulb },
        ].map(({ label, Icon }, index) => (
          <motion.li
            {...reveal({ delay: 0.08 + index * 0.06, y: 16, scale: 0.9 })}
            key={label}
          >
            <span key="icon" aria-hidden="true">
              <Icon size={20} stroke={1.8} />
            </span>
            {label}
          </motion.li>
        ))}
      </ul>
      <motion.p {...reveal({ delay: 0.12 })} className="hero-lead" lang="en">
        Passionate about clean code, efficient solutions, and building
        well-structured applications.
      </motion.p>
      <motion.p
        {...reveal({ delay: 0.14 })}
        className="hero-stack-label"
        lang="en"
      >
        My favorite tech stack &amp; tools:
      </motion.p>
      <motion.ul
        {...reveal({ delay: 0.18, y: 18, scale: 0.9 })}
        className="hero-stack"
        aria-label={english ? "Favorite tools" : "Công nghệ yêu thích"}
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
          {english ? "View projects" : "Xem dự án"}
        </a>
        <a className="button" href="#contact">
          {english ? "Contact" : "Liên hệ"}
        </a>
      </motion.div>
    </section>
  );
}
