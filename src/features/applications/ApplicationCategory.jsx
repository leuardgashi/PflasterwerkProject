import { useTranslation } from 'react-i18next'

export function ApplicationCategory({ category, index }) {
  const { t } = useTranslation()
  const textKey = `applications.categories.${category.translationKey}`
  const { image } = category

  return (
    <article className="application-category" aria-labelledby={`${category.id}-title`}>
      <div className="application-category__visual">
        <img
          src={image.large}
          srcSet={`${image.small} 640w, ${image.large} 1280w`}
          sizes="(max-width: 699px) 92vw, (max-width: 1099px) 44vw, (max-width: 1408px) 29vw, 400px"
          width={image.width}
          height={image.height}
          alt={t(`${textKey}.imageAlt`)}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="application-category__body">
        <p className="application-category__number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</p>
        <h3 id={`${category.id}-title`}>{t(`${textKey}.title`)}</h3>
        <p>{t(`${textKey}.description`)}</p>
      </div>
    </article>
  )
}
