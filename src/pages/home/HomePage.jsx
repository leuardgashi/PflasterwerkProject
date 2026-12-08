import { useTranslation } from 'react-i18next'
import { navigationItems } from '../../config/navigation.js'
import { HeroSection } from '../../features/hero/HeroSection.jsx'
import { ProductsSection } from '../../features/products/ProductsSection.jsx'
import { ApplicationsSection } from '../../features/applications/ApplicationsSection.jsx'
import { QualitySection } from '../../features/quality/QualitySection.jsx'
import { Container } from '../../shared/components/ui/Container.jsx'
import { Section } from '../../shared/components/ui/Section.jsx'
import { SectionHeading } from '../../shared/components/ui/SectionHeading.jsx'

export function HomePage() {
  const { t } = useTranslation()

  return (
    <>
      <HeroSection />
      <ProductsSection />
      <ApplicationsSection />
      <QualitySection />
      {navigationItems.slice(2).map((item, index) => (
        <Section key={item.id} id={item.id} labelledBy={`${item.id}-heading`}>
          <Container narrow>
            <SectionHeading
              id={`${item.id}-heading`}
              eyebrow={String(index + 3).padStart(2, '0')}
              title={t(item.labelKey)}
              description={t(`home.sections.${item.id}`)}
            />
          </Container>
        </Section>
      ))}
    </>
  )
}
