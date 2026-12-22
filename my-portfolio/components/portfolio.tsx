"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { I18nextProvider } from "react-i18next";
import { createPortfolioI18n } from "@/lib/i18n";
import CvDialog from "./portfolio/cv/cv-dialog";
import CodeGrid from "./code-grid";
import ContactSection from "./portfolio/contact-section";
import HeroSection from "./portfolio/hero-section";
import JourneySection from "./portfolio/journey-section";
import ProjectsSection from "./portfolio/projects-section";
import SiteHeader from "./portfolio/site-header";
import SkillsSection from "./portfolio/skills-section";

export default function Portfolio() {
  const [i18n] = useState(createPortfolioI18n);
  const [cvTrigger, setCvTrigger] = useState<HTMLButtonElement | null>(null);
  const openCv = (event: MouseEvent<HTMLButtonElement>) => setCvTrigger(event.currentTarget);

  useEffect(() => {
    function syncDocument(language: string) {
      document.documentElement.lang = language;
      document.title = i18n.t("meta.title");
      document.querySelector('meta[name="description"]')?.setAttribute("content", i18n.t("meta.description"));
    }
    syncDocument(i18n.language);
    i18n.on("languageChanged", syncDocument);
    return () => { i18n.off("languageChanged", syncDocument); };
  }, [i18n]);

  return (
    <I18nextProvider i18n={i18n}>
      <div className="portfolio" id="top">
        <CodeGrid />
        <SiteHeader onOpenCv={openCv} />
        <main>
          <HeroSection />
          <ProjectsSection />
          <SkillsSection />
          <JourneySection />
          <ContactSection onOpenCv={openCv} />
        </main>
        {cvTrigger && <CvDialog trigger={cvTrigger} onClose={() => setCvTrigger(null)} />}
      </div>
    </I18nextProvider>
  );
}
