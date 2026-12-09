import { useTranslation } from "react-i18next";
import { siteConfig } from "../../config/site.js";
import { Container } from "../../shared/components/ui/Container.jsx";
import { Section } from "../../shared/components/ui/Section.jsx";
import { SectionHeading } from "../../shared/components/ui/SectionHeading.jsx";
import { ContactForm } from "./ContactForm.jsx";
import { getPublicContactInfo } from "./contactInfo.js";
import "./ContactSection.css";

export function ContactSection() {
  const { t } = useTranslation();
  const info = getPublicContactInfo(siteConfig.contact);

  return (
    <Section id="contact" labelledBy="contact-heading" className="contact">
      <Container>
        <div className="contact__layout">
          <div className="contact__intro">
            <SectionHeading
              id="contact-heading"
              eyebrow={t("contact.eyebrow")}
              title={t("contact.heading")}
              description={t("contact.description")}
            />
            {Object.keys(info).length > 0 && (
              <address className="contact__details">
                {info.email && (
                  <p>
                    <span>{t("contact.details.email")}</span>
                    <a href={info.email.href}>{info.email.label}</a>
                  </p>
                )}
                {info.phone && (
                  <p>
                    <span>{t("contact.details.phone")}</span>
                    <a href={info.phone.href}>{info.phone.label}</a>
                  </p>
                )}
                {info.address && (
                  <p>
                    <span>{t("contact.details.address")}</span>
                    {info.address}
                  </p>
                )}
                {info.openingHours && (
                  <p>
                    <span>{t("contact.details.openingHours")}</span>
                    {info.openingHours}
                  </p>
                )}
              </address>
            )}
          </div>
          <ContactForm />
        </div>
      </Container>
    </Section>
  );
}
