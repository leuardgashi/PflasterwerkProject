import { useTranslation } from "react-i18next";
import { contactItem, navigationItems } from "../../config/navigation.js";
import { Container } from "../../shared/components/ui/Container.jsx";
import courtyardSmall from "../../assets/images/hero/courtyard-paving-concept-800.jpg";
import courtyardLarge from "../../assets/images/hero/courtyard-paving-concept-1600.jpg";
import "./HeroSection.css";

const productsItem = navigationItems.find(({ id }) => id === "products");

export function HeroSection() {
  const { t } = useTranslation();

  return (
    <section className="hero" aria-labelledby="hero-title">
      <Container>
        <div className="hero__content">
          <div className="hero__statement">
            <p className="hero__eyebrow">{t("hero.eyebrow")}</p>
            <h1 id="hero-title">{t("hero.headline")}</h1>
          </div>
          <div className="hero__support">
            <p className="hero__description">{t("hero.description")}</p>
            <div className="hero__actions">
              <a
                className="hero__action hero__action--primary"
                href={productsItem.href}
              >
                {t("hero.primaryCta")}
              </a>
              <a
                className="hero__action hero__action--secondary"
                href={contactItem.href}
              >
                {t("hero.secondaryCta")}
              </a>
            </div>
          </div>
        </div>
        <figure className="hero__figure">
          <img
            className="hero__image"
            src={courtyardLarge}
            srcSet={`${courtyardSmall} 800w, ${courtyardLarge} 1600w`}
            sizes="(max-width: 400px) calc(100vw - 2rem), (max-width: 1408px) 92vw, 1280px"
            width="1600"
            height="900"
            alt={t("hero.imageAlt")}
            fetchPriority="high"
            decoding="async"
          />
          <figcaption>{t("hero.imageCaption")}</figcaption>
        </figure>
      </Container>
    </section>
  );
}
