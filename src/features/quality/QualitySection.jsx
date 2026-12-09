import { useTranslation } from "react-i18next";
import { Container } from "../../shared/components/ui/Container.jsx";
import { Section } from "../../shared/components/ui/Section.jsx";
import { SectionHeading } from "../../shared/components/ui/SectionHeading.jsx";
import { qualityBenefits } from "./qualityBenefits.js";
import "./QualitySection.css";

export function QualitySection() {
  const { t } = useTranslation();

  return (
    <Section id="quality" labelledBy="quality-heading" className="quality">
      <Container>
        <div className="quality__layout">
          <SectionHeading
            id="quality-heading"
            eyebrow={t("quality.eyebrow")}
            title={t("quality.heading")}
            description={t("quality.description")}
          />
          <ol className="quality__benefits">
            {qualityBenefits.map((benefit, index) => {
              const textKey = `quality.benefits.${benefit.translationKey}`;
              return (
                <li key={benefit.id}>
                  <h3>
                    <span aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {t(`${textKey}.title`)}
                  </h3>
                  <p>{t(`${textKey}.description`)}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
