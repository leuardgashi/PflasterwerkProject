import { useTranslation } from "react-i18next";

export function ProductCategory({ category, index }) {
  const { t } = useTranslation();
  const { id, translationKey, featured, image } = category;
  const textKey = `products.categories.${translationKey}`;
  const sizes = featured
    ? "(max-width: 959px) 92vw, (max-width: 1408px) 54vw, 760px"
    : "(max-width: 719px) 92vw, (max-width: 1408px) 44vw, 616px";

  return (
    <article
      className={`product-category${featured ? " product-category--featured" : ""}`}
      aria-labelledby={`${id}-title`}
    >
      <div className="product-category__visual">
        <img
          src={image.large}
          srcSet={`${image.small} 640w, ${image.large} 1280w`}
          sizes={sizes}
          width={image.width}
          height={image.height}
          alt={t(`${textKey}.imageAlt`)}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="product-category__body">
        <p className="product-category__number" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </p>
        <h3 id={`${id}-title`}>{t(`${textKey}.title`)}</h3>
        <p className="product-category__description">
          {t(`${textKey}.description`)}
        </p>
      </div>
    </article>
  );
}
