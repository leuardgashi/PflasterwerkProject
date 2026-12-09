import { useTranslation } from "react-i18next";

export function ProjectInspiration({ concept, index }) {
  const { t } = useTranslation();
  const textKey = `projects.concepts.${concept.translationKey}`;
  const { image } = concept;
  const isWide = index === 0 || index === 3;

  return (
    <article
      className={`project-inspiration${isWide ? " project-inspiration--wide" : ""}`}
      aria-labelledby={`${concept.id}-title`}
    >
      <div className="project-inspiration__visual">
        <img
          src={image.large}
          srcSet={`${image.small} 640w, ${image.large} 1280w`}
          sizes={
            isWide
              ? "(max-width: 699px) 92vw, (max-width: 1099px) 90vw, (max-width: 1408px) 60vw, 800px"
              : "(max-width: 699px) 92vw, (max-width: 1408px) 43vw, 590px"
          }
          width={image.width}
          height={image.height}
          alt={t(`${textKey}.imageAlt`)}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="project-inspiration__caption">
        <span className="project-inspiration__index" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div>
          <h3 id={`${concept.id}-title`}>{t(`${textKey}.title`)}</h3>
          <p>{t(`${textKey}.description`)}</p>
        </div>
      </div>
    </article>
  );
}
