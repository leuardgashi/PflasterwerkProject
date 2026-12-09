import { siteConfig } from "../config/site.js";
import { isSupportedLanguage } from "./languagePreference.js";

export function applyDocumentMetadata(language, translate) {
  if (typeof document === "undefined") return;

  const activeLanguage = isSupportedLanguage(language)
    ? language
    : siteConfig.defaultLanguage;
  const values = { brand: siteConfig.siteTitle };

  document.documentElement.lang = activeLanguage;
  document.title = translate("metadata.title", values);

  const description = document.querySelector('meta[name="description"]');
  description?.setAttribute(
    "content",
    translate("metadata.description", values),
  );
}
