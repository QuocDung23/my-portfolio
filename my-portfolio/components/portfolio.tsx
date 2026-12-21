"use client";

import { useState, type MouseEvent } from "react";
import type { Language } from "@/lib/constants";
import CvDialog from "./portfolio/cv/cv-dialog";
import CodeGrid from "./code-grid";
import ContactSection from "./portfolio/contact-section";
import HeroSection from "./portfolio/hero-section";
import JourneySection from "./portfolio/journey-section";
import ProjectsSection from "./portfolio/projects-section";
import SiteHeader from "./portfolio/site-header";
import SkillsSection from "./portfolio/skills-section";

export default function Portfolio() {
  const [language, setLanguage] = useState<Language>("vi");
  const [cvTrigger, setCvTrigger] = useState<HTMLButtonElement | null>(null);
  const openCv = (event: MouseEvent<HTMLButtonElement>) => setCvTrigger(event.currentTarget);
  const english = language === "en";

  return (
    <div className="portfolio" id="top" lang={language}>
      <CodeGrid />
      <SiteHeader language={language} onLanguageChange={setLanguage} onOpenCv={openCv} />
      <main>
        <HeroSection english={english} />
        <ProjectsSection language={language} />
        <SkillsSection english={english} />
        <JourneySection english={english} />
        <ContactSection english={english} onOpenCv={openCv} />
      </main>
      {cvTrigger && <CvDialog trigger={cvTrigger} language={language} onClose={() => setCvTrigger(null)} />}
    </div>
  );
}
