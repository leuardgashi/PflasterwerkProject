import { useTranslation } from "react-i18next";
import { Container } from "../../shared/components/ui/Container.jsx";
import { Section } from "../../shared/components/ui/Section.jsx";
import { SectionHeading } from "../../shared/components/ui/SectionHeading.jsx";
import { ProjectInspiration } from "./ProjectInspiration.jsx";
import { projectInspirations } from "./projectInspirations.js";
import "./ProjectsSection.css";

export function ProjectsSection() {
  const { t } = useTranslation();

  return (
    <Section id="projects" labelledBy="projects-heading" className="projects">
      <Container>
        <div className="projects__intro">
          <SectionHeading
            id="projects-heading"
            eyebrow={t("projects.eyebrow")}
            title={t("projects.heading")}
            description={t("projects.description")}
          />
          <div className="projects__disclosures">
            <p>{t("projects.previewDisclosure")}</p>
            <p>{t("projects.imageDisclosure")}</p>
          </div>
        </div>
        <div className="projects__gallery">
          {projectInspirations.map((concept, index) => (
            <ProjectInspiration
              key={concept.id}
              concept={concept}
              index={index}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
