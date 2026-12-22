"use client";

import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import { useReveal } from "./use-reveal";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconArrowBigUp,
  IconBrandFacebook,
  IconBrandGithub,
  IconBrandLinkedin,
  IconCommand,
  IconFileCv,
  IconMail,
  IconOption,
  IconSend,
} from "@tabler/icons-react";
import { CONTACTS } from "@/lib/constants";

const icons = {
  mail: IconMail,
  linkedin: IconBrandLinkedin,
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
  onOpenCv: React.MouseEventHandler<HTMLButtonElement>;
};

/** Contact CTA paired with the keyboard-grid social links. */
export default function ContactSection({ onOpenCv }: ContactSectionProps) {
  const { t } = useTranslation();
  const reveal = useReveal();
  return (
    <section
      className="contact section"
      id="contact"
      aria-labelledby="contact-title"
    >
      <motion.div {...reveal({ x: -28, y: 12 })} className="contact-copy">
        <h2 id="contact-title">
          {t("contact.open")}{" "}
          <span>{t("contact.opportunities")}</span>
        </h2>
        <p>
          {t("contact.body")}
        </p>
        <a className="contact-action" href={CONTACTS[0].href}>
          {t("contact.getInTouch")}
          <IconArrowRight size={20} stroke={1.6} aria-hidden="true" />
          <span className="button button-primary">
            <IconSend size={17} aria-hidden="true" />
            {t("contact.email")}
          </span>
        </a>
      </motion.div>
      <motion.div {...reveal({ delay: 0.1, scale: 0.91 })} className="keyboard">
        <KeyRow keys={["esc", "F1", "F2", "F3", "F4", "F5"]} />
        <KeyRow keys={["±\n§", "!\n1", "@\n2", "#\n3", "$\n4", "%\n5"]} />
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
          R
        </span>
        <button type="button" className="contact-card contact-cv" aria-haspopup="dialog" onClick={onOpenCv}>
          <IconFileCv size={23} aria-hidden="true" />
          <IconArrowUpRight className="contact-arrow" size={17} aria-hidden="true" />
          <strong>{t("cv.title")}</strong>
          <span className="contact-address">{t("cv.view")} · PDF</span>
        </button>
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
