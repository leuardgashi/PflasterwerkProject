import { useTranslation } from "react-i18next";
import { contactItem } from "../../config/navigation.js";
import { Container } from "../../shared/components/ui/Container.jsx";
import { Section } from "../../shared/components/ui/Section.jsx";
import { SectionHeading } from "../../shared/components/ui/SectionHeading.jsx";
import { ApplicationCategory } from "./ApplicationCategory.jsx";
import { applicationCategories } from "./applicationCategories.js";
import "./ApplicationsSection.css";

export function ApplicationsSection() {
  const { t } = useTranslation();

  return (
    <Section
      id="applications"
      labelledBy="applications-heading"
      className="applications"
    >
      <Container>
        <div className="applications__intro">
          <SectionHeading
            id="applications-heading"
            eyebrow={t("applications.eyebrow")}
            title={t("applications.heading")}
            description={t("applications.description")}
          />
          <div className="applications__disclosures">
            <p>{t("applications.previewDisclosure")}</p>
            <p>{t("applications.imageDisclosure")}</p>
          </div>
        </div>
        <div className="applications__gallery">
          {applicationCategories.map((category) => (
            <ApplicationCategory key={category.id} category={category} />
          ))}
        </div>
        <div className="applications__outro">
          <a href={contactItem.href} className="applications__action">
            {t("applications.inquiryAction")}
          </a>
        </div>
      </Container>
    </Section>
  );
}
