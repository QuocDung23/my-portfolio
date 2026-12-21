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

const greeting = "Hi, I’m Quoc Dung.";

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
        Full-Stack Developer
      </motion.p>
      <ul className="hero-values" lang={english ? "en" : "vi"}>
        {[
          { en: "Clean Code", vi: "Code sạch", Icon: IconCode },
          { en: "Clear Logic", vi: "Logic rõ ràng", Icon: IconGitBranch },
          { en: "Better Solutions", vi: "Giải pháp tốt hơn", Icon: IconBulb },
        ].map(({ en, vi, Icon }, index) => (
          <motion.li
            {...reveal({ delay: 0.08 + index * 0.06, y: 16, scale: 0.9 })}
            key={en}
          >
            <span key="icon" aria-hidden="true">
              <Icon size={20} stroke={1.8} />
            </span>
            {english ? en : vi}
          </motion.li>
        ))}
      </ul>
      <motion.p
        {...reveal({ delay: 0.12 })}
        className="hero-lead"
        lang={english ? "en" : "vi"}
      >
        {english
          ? "I enjoy writing clean code, solving problems, and building well-structured applications."
          : "Mình thích viết code sạch, tìm giải pháp hiệu quả và xây dựng ứng dụng có cấu trúc rõ ràng."}
      </motion.p>
      <motion.p
        {...reveal({ delay: 0.14 })}
        className="hero-stack-label"
        lang={english ? "en" : "vi"}
      >
        {english
          ? "My favorite technologies and tools"
          : "Công nghệ và công cụ mình yêu thích"}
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
