"use client";

import { useState } from "react";
import type { Language } from "@/lib/constants";
import CodeGrid from "./code-grid";
import ContactSection from "./portfolio/contact-section";
import HeroSection from "./portfolio/hero-section";
import JourneySection from "./portfolio/journey-section";
import ProjectsSection from "./portfolio/projects-section";
import SiteHeader from "./portfolio/site-header";
import SkillsSection from "./portfolio/skills-section";

export default function Portfolio() {
  const [language, setLanguage] = useState<Language>("vi");
  const english = language === "en";

  return (
    <div className="portfolio" id="top" lang={language}>
      <CodeGrid />
      <SiteHeader language={language} onLanguageChange={setLanguage} />
      <main>
        <HeroSection english={english} />
        <ProjectsSection language={language} />
        <SkillsSection english={english} />
        <JourneySection english={english} />
        <ContactSection english={english} />
      </main>
    </div>
  );
}
