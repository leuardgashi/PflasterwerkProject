import { useTranslation } from "react-i18next";
import { siteConfig } from "../../../config/site.js";
import { changeSiteLanguage } from "../../../i18n/index.js";
import "./LanguageSwitcher.css";

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const activeLanguage = i18n.resolvedLanguage ?? i18n.language;

  return (
    <div
      className="language-switcher"
      role="group"
      aria-label={t("language.label")}
    >
      {siteConfig.supportedLanguages.map((language) => (
        <button
          key={language}
          type="button"
          className="language-switcher__option"
          aria-label={t("language.option", {
            language: t(`language.${language}`),
          })}
          aria-pressed={activeLanguage === language}
          onClick={() => void changeSiteLanguage(language)}
        >
          {language.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
