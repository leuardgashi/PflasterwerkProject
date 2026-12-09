import { HeroSection } from "../../features/hero/HeroSection.jsx";
import { ProductsSection } from "../../features/products/ProductsSection.jsx";
import { ApplicationsSection } from "../../features/applications/ApplicationsSection.jsx";
import { QualitySection } from "../../features/quality/QualitySection.jsx";
import { ProjectsSection } from "../../features/projects/ProjectsSection.jsx";
import { CompanySection } from "../../features/company/CompanySection.jsx";
import { ContactSection } from "../../features/contact/ContactSection.jsx";

export function HomePage() {
  return (
    <>
      <HeroSection />
      <ProductsSection />
      <ApplicationsSection />
      <QualitySection />
      <ProjectsSection />
      <CompanySection />
      <ContactSection />
    </>
  );
}
