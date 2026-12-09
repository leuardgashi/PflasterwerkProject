import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { siteConfig } from "../config/site.js";
import { applyDocumentMetadata } from "./documentMetadata.js";
import {
  isSupportedLanguage,
  getInitialLanguage,
  saveLanguagePreference,
} from "./languagePreference.js";
import de from "./locales/de.json";
import en from "./locales/en.json";

const resources = {
  de: { translation: de },
  en: { translation: en },
};

i18n.use(initReactI18next);
i18n.on("languageChanged", (language) => {
  applyDocumentMetadata(language, i18n.getFixedT(language));
});

void i18n.init({
  resources,
  lng: getInitialLanguage(),
  fallbackLng: siteConfig.defaultLanguage,
  supportedLngs: [...siteConfig.supportedLanguages],
  initAsync: false,
  interpolation: { escapeValue: false },
});

export async function changeSiteLanguage(language) {
  if (!isSupportedLanguage(language)) return false;

  try {
    await i18n.changeLanguage(language);
    saveLanguagePreference(language);
    return true;
  } catch {
    return false;
  }
}

export { i18n };
