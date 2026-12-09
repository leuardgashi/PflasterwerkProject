import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { navigationItems, contactItem } from "../../config/navigation.js";
import { siteConfig } from "../../config/site.js";
import { Container } from "../../shared/components/ui/Container.jsx";
import { LanguageSwitcher } from "../../shared/components/ui/LanguageSwitcher.jsx";
import "./Header.css";

const mobileQuery = "(min-width: 75rem)";

export function Header() {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => {
    if (typeof window.matchMedia !== "function") return undefined;
    const media = window.matchMedia(mobileQuery);
    const closeOnDesktop = () => {
      if (media.matches) setIsOpen(false);
    };
    media.addEventListener("change", closeOnDesktop);
    window.addEventListener("resize", closeOnDesktop);
    const observer =
      typeof ResizeObserver === "function"
        ? new ResizeObserver(closeOnDesktop)
        : null;
    observer?.observe(document.documentElement);
    closeOnDesktop();
    return () => {
      media.removeEventListener("change", closeOnDesktop);
      window.removeEventListener("resize", closeOnDesktop);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <header className="site-header">
      <a
        className="skip-link"
        href="#main-content"
        onClick={() => setIsOpen(false)}
      >
        {t("accessibility.skipToContent")}
      </a>
      <Container>
        <div className="site-header__row">
          <a
            className="site-brand"
            href="#top"
            onClick={() => setIsOpen(false)}
          >
            {siteConfig.brandName}
          </a>

          <nav
            className="desktop-nav"
            aria-label={t("navigation.primaryLabel")}
          >
            <ul>
              {navigationItems
                .filter(({ id }) => id !== contactItem.id)
                .map((item) => (
                  <li key={item.id}>
                    <a href={item.href}>{t(item.labelKey)}</a>
                  </li>
                ))}
            </ul>
          </nav>

          <div className="site-header__actions">
            <LanguageSwitcher />
            <a className="header-contact" href={contactItem.href}>
              {t("navigation.contact")}
            </a>
          </div>

          <button
            ref={toggleRef}
            className="menu-toggle"
            type="button"
            aria-label={t(isOpen ? "header.closeMenu" : "header.openMenu")}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((open) => !open)}
          >
            <span className="menu-toggle__icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>{t(isOpen ? "header.close" : "header.menu")}</span>
          </button>
        </div>

        <nav
          id="mobile-navigation"
          className="mobile-nav"
          aria-label={t("navigation.primaryLabel")}
          hidden={!isOpen}
        >
          <ul>
            {navigationItems
              .filter(({ id }) => id !== contactItem.id)
              .map((item) => (
                <li key={item.id}>
                  <a href={item.href} onClick={() => setIsOpen(false)}>
                    {t(item.labelKey)}
                  </a>
                </li>
              ))}
          </ul>
          <a
            className="mobile-nav__contact"
            href={contactItem.href}
            onClick={() => setIsOpen(false)}
          >
            {t("header.contactCta")}
          </a>
          <LanguageSwitcher />
        </nav>
      </Container>
    </header>
  );
}
