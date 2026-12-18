"use client";

import { NAVIGATION, type Language } from "@/lib/constants";

type SiteHeaderProps = {
  language: Language;
  onLanguageChange: (language: Language) => void;
};

/** Top navigation bar with brand mark, section links, and VI/EN switcher. */
export default function SiteHeader({ language, onLanguageChange }: SiteHeaderProps) {
  const english = language === "en";

  return (
    <header className="site-header">
      <a className="brand" href="#intro">
        <span aria-hidden="true" /> Quoc Dung
      </a>
      <nav className="site-nav" aria-label={english ? "Main navigation" : "Điều hướng chính"}>
        {NAVIGATION.map((item) => (
          <a key={item.id} href={`#${item.id}`}>
            {item[language]}
          </a>
        ))}
      </nav>
      <div className="language-switch" role="group" aria-label={english ? "Language" : "Ngôn ngữ"}>
        <button type="button" lang="vi" aria-label="Tiếng Việt" aria-pressed={!english} onClick={() => onLanguageChange("vi")}>
          VI
        </button>
        <span aria-hidden="true">·</span>
        <button type="button" lang="en" aria-label="English" aria-pressed={english} onClick={() => onLanguageChange("en")}>
          EN
        </button>
      </div>
    </header>
  );
}
