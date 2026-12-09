import { useTranslation } from "react-i18next";
import { navigationItems, contactItem } from "../../config/navigation.js";
import { siteConfig } from "../../config/site.js";
import { Container } from "../../shared/components/ui/Container.jsx";
import "./Footer.css";

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer__grid">
          <div>
            <a className="site-footer__brand" href="#top">
              {siteConfig.brandName}
            </a>
            <p className="site-footer__description">
              {t("footer.description")}
            </p>
          </div>
          <nav aria-label={t("footer.navigationLabel")}>
            <h2 className="site-footer__heading">{t("footer.explore")}</h2>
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
          <div>
            <h2 className="site-footer__heading">{t("navigation.contact")}</h2>
            <a href={contactItem.href}>{t("footer.contactLink")}</a>
          </div>
        </div>
        <div className="site-footer__bottom">
          <p>
            {t("footer.copyright", {
              year: new Date().getFullYear(),
              brand: siteConfig.brandName,
            })}
          </p>
          <div className="site-footer__legal">
            <details>
              <summary>{t("footer.legalNotice")}</summary>
              <p>{t("footer.legalPending")}</p>
            </details>
            <details>
              <summary>{t("footer.privacyPolicy")}</summary>
              <p>{t("footer.privacyPending")}</p>
            </details>
          </div>
        </div>
      </Container>
    </footer>
  );
}
