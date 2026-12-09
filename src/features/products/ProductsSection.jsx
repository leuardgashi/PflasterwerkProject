import { useTranslation } from "react-i18next";
import { contactItem } from "../../config/navigation.js";
import { Container } from "../../shared/components/ui/Container.jsx";
import { Section } from "../../shared/components/ui/Section.jsx";
import { SectionHeading } from "../../shared/components/ui/SectionHeading.jsx";
import { ProductCategory } from "./ProductCategory.jsx";
import { productCategories } from "./productCategories.js";
import "./ProductsSection.css";

export function ProductsSection() {
  const { t } = useTranslation();
  const [featuredCategory, ...supportingCategories] = productCategories;

  return (
    <Section id="products" labelledBy="products-heading" className="products">
      <Container>
        <div className="products__header">
          <SectionHeading
            id="products-heading"
            eyebrow={t("products.eyebrow")}
            title={t("products.heading")}
            description={t("products.description")}
          />
          <div className="products__disclosures">
            <p>{t("products.previewDisclosure")}</p>
            <p>{t("products.imageDisclosure")}</p>
          </div>
        </div>

        <div className="products__collection">
          <ProductCategory category={featuredCategory} index={0} />
          <div className="products__supporting">
            {supportingCategories.map((category, index) => (
              <ProductCategory
                key={category.id}
                category={category}
                index={index + 1}
              />
            ))}
          </div>
        </div>

        <div className="products__outro">
          <a className="products__action" href={contactItem.href}>
            {t("products.inquiryAction")}
          </a>
        </div>
      </Container>
    </Section>
  );
}
