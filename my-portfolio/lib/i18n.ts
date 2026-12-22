import { createInstance } from "i18next";
import en from "./locales/en";
import vi from "./locales/vi";

export const defaultLanguage = "en";

export function createPortfolioI18n() {
  const i18n = createInstance();
  void i18n.init({
    resources: { en: { translation: en }, vi: { translation: vi satisfies typeof en } },
    lng: defaultLanguage,
    fallbackLng: defaultLanguage,
    supportedLngs: ["en", "vi"],
    initAsync: false,
    interpolation: { escapeValue: false },
  });
  return i18n;
}
