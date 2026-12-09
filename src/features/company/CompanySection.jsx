import { useTranslation } from "react-i18next";
import { siteConfig } from "../../config/site.js";
import { Container } from "../../shared/components/ui/Container.jsx";
import { Section } from "../../shared/components/ui/Section.jsx";
import { SectionHeading } from "../../shared/components/ui/SectionHeading.jsx";
import "./CompanySection.css";

export function CompanySection() {
  const { t } = useTranslation();

  return (
    <Section id="about" labelledBy="about-heading" className="company">
      <Container>
        <div className="company__layout">
          <SectionHeading
            id="about-heading"
            eyebrow={t("company.eyebrow", { brand: siteConfig.brandName })}
            title={t("company.heading")}
          />
          <div className="company__body">
            <p className="company__lead">{t("company.paragraphs.first")}</p>
            <p>{t("company.paragraphs.second")}</p>
          </div>
        </div>
        <p className="company__preview">{t("company.previewDisclosure")}</p>
      </Container>
    </Section>
  );
}
