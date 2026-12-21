"use client";

import { motion } from "motion/react";
import { useReveal } from "./use-reveal";
import {
  IconArrowUpRight,
  IconArrowBigUp,
  IconArrowBarToRight,
  IconBrandFacebook,
  IconBrandGithub,
  IconCommand,
  IconMail,
  IconOption,
  IconSend,
} from "@tabler/icons-react";
import { CONTACTS } from "@/lib/constants";

const icons = {
  mail: IconMail,
  github: IconBrandGithub,
  facebook: IconBrandFacebook,
};

function KeyRow({ keys }: { keys: string[] }) {
  return (
    <div className="key-row" aria-hidden="true">
      {keys.map((key) => (
        <span className="key" key={key}>
          {key}
        </span>
      ))}
    </div>
  );
}

type ContactSectionProps = {
  english: boolean;
};

/** Contact CTA paired with the keyboard-grid social links. */
export default function ContactSection({ english }: ContactSectionProps) {
  const reveal = useReveal();
  return (
    <section
      className="contact section"
      id="contact"
      aria-labelledby="contact-title"
    >
      <motion.div {...reveal({ x: -28, y: 12 })} className="contact-copy">
        <h2 id="contact-title">
          {english ? "Let’s work together." : "Cùng làm việc nhé."}
        </h2>
        <p>
          {english
            ? "I’m open to new opportunities."
            : "Mình sẵn sàng cho cơ hội mới."}
        </p>
        <a className="button button-primary" href={CONTACTS[0].href}>
          <IconSend size={17} aria-hidden="true" />
          {english ? "Email me" : "Gửi email"}
        </a>
      </motion.div>
      <motion.div {...reveal({ delay: 0.1, scale: 0.91 })} className="keyboard">
        <KeyRow keys={["esc", "F1", "F2", "F3", "F4", "F5"]} />
        <KeyRow keys={["±\n§", "!\n1", "@\n2", "#\n3", "$\n4", "%\n5"]} />
        <span className="key key-tab" aria-hidden="true">
          <IconArrowBarToRight />
        </span>
        {CONTACTS.map((contact) => {
          const Icon = icons[contact.position];
          return (
            <a
              className={`contact-card contact-${contact.position}`}
              href={contact.href}
              key={contact.name}
            >
              <Icon size={23} stroke={1.7} aria-hidden="true" />
              <IconArrowUpRight
                className="contact-arrow"
                size={17}
                aria-hidden="true"
              />
              <strong>{contact.name}</strong>
              <span className="contact-address">{contact.label}</span>
            </a>
          );
        })}
        <span className="key" aria-hidden="true">
          E
        </span>
        <span className="key" aria-hidden="true">
          R
        </span>
        <span className="key" aria-hidden="true">
          D
        </span>
        <span className="key" aria-hidden="true">
          F
        </span>
        <div className="key-row" aria-hidden="true">
          <span className="key">
            <IconArrowBigUp />
          </span>
          {["Z", "X", "C", "V"].map((key) => (
            <span className="key" key={key}>
              {key}
            </span>
          ))}
        </div>
        <div className="key-row" aria-hidden="true">
          <span className="key">fn</span>
          <span className="key">
            <IconOption />
          </span>
          <span className="key">
            <IconCommand />
          </span>
          <span className="key" />
        </div>
      </motion.div>
    </section>
  );
}
