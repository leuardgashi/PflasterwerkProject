import { siteConfig } from "../config/site.js";

export const languageStorageKey = "pflasterwerk.language";

export function isSupportedLanguage(language) {
  return siteConfig.supportedLanguages.includes(language);
}

export function readLanguagePreference(storage) {
  try {
    const savedLanguage = (storage ?? globalThis.localStorage)?.getItem(
      languageStorageKey,
    );

    return isSupportedLanguage(savedLanguage) ? savedLanguage : null;
  } catch {
    return null;
  }
}

export function getInitialLanguage(storage) {
  return readLanguagePreference(storage) ?? siteConfig.defaultLanguage;
}

export function saveLanguagePreference(language, storage) {
  if (!isSupportedLanguage(language)) return false;

  try {
    const targetStorage = storage ?? globalThis.localStorage;
    if (!targetStorage) return false;

    targetStorage.setItem(languageStorageKey, language);
    return true;
  } catch {
    return false;
  }
}
